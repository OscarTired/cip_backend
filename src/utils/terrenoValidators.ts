import { body } from 'express-validator';

export const terrenoValidation = [
  body('titulo')
    .trim()
    .notEmpty()
    .withMessage('El título es requerido')
    .isLength({ min: 5, max: 200 })
    .withMessage('El título debe tener entre 5 y 200 caracteres'),
  body('area_m2')
    .notEmpty()
    .withMessage('El área es requerida')
    .isFloat({ min: 1 })
    .withMessage('El área debe ser mayor a 0'),
  body('precio_total')
    .notEmpty()
    .withMessage('El precio es requerido')
    .isFloat({ min: 1 })
    .withMessage('El precio debe ser mayor a 0'),
  body('distrito')
    .trim()
    .notEmpty()
    .withMessage('El distrito es requerido'),
  body('zonificacion')
    .notEmpty()
    .withMessage('La zonificación es requerida')
    .isIn(['I-1', 'I-2', 'I-3', 'I-4', 'ZHR', 'COMERCIAL', 'MIXTO'])
    .withMessage('Zonificación inválida'),
  body('tipo_oferta')
    .optional()
    .isIn(['VENTA', 'ALQUILER', 'AMBOS'])
    .withMessage('Tipo de oferta inválido'),
  body('estado_legal')
    .optional()
    .isIn(['SANEADO', 'EN_PROCESO', 'LITIGIO', 'SIN_SANEAR'])
    .withMessage('Estado legal inválido'),
  body('coordenadas_lat')
    .optional()
    .isFloat({ min: -90, max: 90 })
    .withMessage('Latitud inválida'),
  body('coordenadas_lng')
    .optional()
    .isFloat({ min: -180, max: 180 })
    .withMessage('Longitud inválida'),
  body('imagenes')
    .optional()
    .isArray()
    .withMessage('Las imágenes deben ser un array'),
  body('servicios_disponibles')
    .optional()
    .isArray()
    .withMessage('Los servicios deben ser un array'),
];

export const terrenoUpdateValidation = [
  body('titulo')
    .optional()
    .trim()
    .isLength({ min: 5, max: 200 })
    .withMessage('El título debe tener entre 5 y 200 caracteres'),
  body('area_m2')
    .optional()
    .isFloat({ min: 1 })
    .withMessage('El área debe ser mayor a 0'),
  body('precio_total')
    .optional()
    .isFloat({ min: 1 })
    .withMessage('El precio debe ser mayor a 0'),
  body('zonificacion')
    .optional()
    .isIn(['I-1', 'I-2', 'I-3', 'I-4', 'ZHR', 'COMERCIAL', 'MIXTO'])
    .withMessage('Zonificación inválida'),
  body('tipo_oferta')
    .optional()
    .isIn(['VENTA', 'ALQUILER', 'AMBOS'])
    .withMessage('Tipo de oferta inválido'),
  body('estado_legal')
    .optional()
    .isIn(['SANEADO', 'EN_PROCESO', 'LITIGIO', 'SIN_SANEAR'])
    .withMessage('Estado legal inválido'),
  body('estado')
    .optional()
    .isIn(['DISPONIBLE', 'RESERVADO', 'VENDIDO', 'ALQUILADO', 'INACTIVO'])
    .withMessage('Estado inválido'),
];
