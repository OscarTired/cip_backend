import { body } from 'express-validator';

export const registerValidation = [
  body('email')
    .isEmail()
    .withMessage('Email inválido')
    .normalizeEmail(),
  body('password')
    .isLength({ min: 8 })
    .withMessage('La contraseña debe tener al menos 8 caracteres')
    .matches(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)/)
    .withMessage('La contraseña debe contener al menos una mayúscula, una minúscula y un número'),
  body('nombre')
    .trim()
    .notEmpty()
    .withMessage('El nombre es requerido')
    .isLength({ min: 2, max: 100 })
    .withMessage('El nombre debe tener entre 2 y 100 caracteres'),
  body('apellido')
    .trim()
    .notEmpty()
    .withMessage('El apellido es requerido')
    .isLength({ min: 2, max: 100 })
    .withMessage('El apellido debe tener entre 2 y 100 caracteres'),
  body('telefono')
    .optional()
    .matches(/^\+?[0-9]{9,15}$/)
    .withMessage('Teléfono inválido'),
  body('dni')
    .trim()
    .notEmpty()
    .withMessage('El DNI es requerido')
    .matches(/^[0-9]{8}$/)
    .withMessage('DNI debe tener 8 dígitos'),
  body('rol')
    .isIn(['ADMIN', 'VENDEDOR', 'COMPRADOR', 'OPERADOR'])
    .withMessage('Rol inválido'),
];

export const loginValidation = [
  body('email')
    .isEmail()
    .withMessage('Email inválido')
    .normalizeEmail(),
  body('password')
    .notEmpty()
    .withMessage('La contraseña es requerida'),
];
