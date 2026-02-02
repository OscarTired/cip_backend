import { Request, Response, NextFunction } from 'express';
import { verifyToken } from '../utils/helpers';
import { AppError } from './errorHandler';
import User from '../models/User';

export interface AuthRequest extends Request {
  user?: {
    id: number;
    email: string;
    rol: string;
  };
}

export const authMiddleware = async (
  req: AuthRequest,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    const authHeader = req.headers.authorization;

    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      throw new AppError('Token no proporcionado', 401);
    }

    const token = authHeader.substring(7);
    const decoded = verifyToken(token);

    if (!decoded) {
      throw new AppError('Token inválido o expirado', 401);
    }

    const user = await User.findByPk(decoded.id);

    if (!user) {
      throw new AppError('Usuario no encontrado', 404);
    }

    if (user.estado !== 'ACTIVO') {
      throw new AppError('Usuario inactivo o suspendido', 403);
    }

    req.user = {
      id: user.id,
      email: user.email,
      rol: user.rol,
    };

    next();
  } catch (error) {
    next(error);
  }
};
