import { Response, NextFunction } from 'express';
import { AuthRequest } from './authMiddleware';
import { AppError } from './errorHandler';

export const roleMiddleware = (...allowedRoles: string[]) => {
  return (req: AuthRequest, res: Response, next: NextFunction): void => {
    try {
      if (!req.user) {
        throw new AppError('Usuario no autenticado', 401);
      }

      if (!allowedRoles.includes(req.user.rol)) {
        throw new AppError('No tienes permisos para acceder a este recurso', 403);
      }

      next();
    } catch (error) {
      next(error);
    }
  };
};
