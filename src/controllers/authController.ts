import { Request, Response, NextFunction } from 'express';
import { validationResult } from 'express-validator';
import User, { UserRole } from '../models/User';
import { hashPassword, comparePassword, generateToken, generateVerificationToken } from '../utils/helpers';
import { AppError } from '../middlewares/errorHandler';
import emailService from '../services/email';

export const register = async (
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      throw new AppError('Errores de validación', 400, errors.array());
    }

    const { email, password, nombre, apellido, telefono, dni, rol } = req.body;

    const existingUser = await User.findOne({ where: { email } });
    if (existingUser) {
      throw new AppError('El email ya está registrado', 409);
    }

    const password_hash = await hashPassword(password);
    const token_verificacion = generateVerificationToken();

    const user = await User.create({
      email,
      password_hash,
      nombre,
      apellido,
      telefono,
      dni,
      rol: rol as UserRole,
      email_verificado: false,
      token_verificacion,
    });

    await emailService.sendVerificationEmail(email, token_verificacion, nombre);

    res.status(201).json({
      success: true,
      message: 'Usuario registrado exitosamente. Por favor verifica tu email.',
      data: {
        id: user.id,
        email: user.email,
        nombre: user.nombre,
        apellido: user.apellido,
        rol: user.rol,
      },
    });
  } catch (error) {
    next(error);
  }
};

export const login = async (
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      throw new AppError('Errores de validación', 400, errors.array());
    }

    const { email, password } = req.body;

    const user = await User.findOne({ where: { email } });
    if (!user) {
      throw new AppError('Credenciales inválidas', 401);
    }

    // Debug: verificar hash almacenado
    // console.log('Debug - Password recibido:', password);
    // console.log('Debug - Hash en BD:', user.password_hash);
    // console.log('Debug - Hash length:', user.password_hash?.length);
    
    const isPasswordValid = await comparePassword(password, user.password_hash);
    // console.log('Debug - Password válido:', isPasswordValid);
    
    if (!isPasswordValid) {
      throw new AppError('Credenciales inválidas', 401);
    }

    if (!user.email_verificado) {
      throw new AppError('Por favor verifica tu email antes de iniciar sesión', 403);
    }

    if (user.estado !== 'ACTIVO') {
      throw new AppError('Tu cuenta está inactiva o suspendida', 403);
    }

    const token = generateToken({
      id: user.id,
      email: user.email,
      rol: user.rol,
    });

    res.json({
      success: true,
      message: 'Inicio de sesión exitoso',
      data: {
        token,
        user: {
          id: user.id,
          email: user.email,
          nombre: user.nombre,
          apellido: user.apellido,
          rol: user.rol,
          email_verificado: user.email_verificado,
          estado: user.estado,
        },
      },
    });
  } catch (error) {
    next(error);
  }
};

export const verifyEmail = async (
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    const { token } = req.query;

    if (!token || typeof token !== 'string') {
      throw new AppError('Token de verificación no proporcionado', 400);
    }

    const user = await User.findOne({ where: { token_verificacion: token } });
    if (!user) {
      throw new AppError('Token de verificación inválido', 400);
    }

    if (user.email_verificado) {
      throw new AppError('El email ya ha sido verificado', 400);
    }

    user.email_verificado = true;
    user.token_verificacion = undefined;
    await user.save();

    await emailService.sendWelcomeEmail(user.email, user.nombre);

    res.json({
      success: true,
      message: 'Email verificado exitosamente',
    });
  } catch (error) {
    next(error);
  }
};

export const getProfile = async (
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    const userId = (req as any).user.id;

    const user = await User.findByPk(userId, {
      attributes: { exclude: ['password_hash', 'token_verificacion'] },
    });

    if (!user) {
      throw new AppError('Usuario no encontrado', 404);
    }

    res.json({
      success: true,
      data: user,
    });
  } catch (error) {
    next(error);
  }
};
