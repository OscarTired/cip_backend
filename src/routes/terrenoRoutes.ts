import { Router } from 'express';
import {
  getTerrenos,
  getTerrenoById,
  createTerreno,
  updateTerreno,
  deleteTerreno,
  getMisTerrenos,
  verificarTerreno,
  getEstadisticas,
} from '../controllers/terrenoController';
import { authMiddleware } from '../middlewares/authMiddleware';
import { roleMiddleware } from '../middlewares/roleMiddleware';
import { terrenoValidation, terrenoUpdateValidation } from '../utils/terrenoValidators';

const router = Router();

// Rutas públicas
router.get('/', getTerrenos);
router.get('/estadisticas', authMiddleware, getEstadisticas);
router.get('/:id', getTerrenoById);

// Rutas protegidas
router.post('/', authMiddleware, terrenoValidation, createTerreno);
router.put('/:id', authMiddleware, terrenoUpdateValidation, updateTerreno);
router.delete('/:id', authMiddleware, deleteTerreno);

// Rutas específicas por rol
router.get('/usuario/mis-terrenos', authMiddleware, getMisTerrenos);
router.patch('/:id/verificar', authMiddleware, roleMiddleware('ADMIN', 'OPERADOR'), verificarTerreno);

export default router;
