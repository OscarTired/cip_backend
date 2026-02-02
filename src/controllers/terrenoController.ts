import { Request, Response, NextFunction } from 'express';
import { validationResult } from 'express-validator';
import { Op } from 'sequelize';
import { Terreno, User } from '../models';
import { AppError } from '../middlewares/errorHandler';
import { EstadoTerreno, Zonificacion, TipoOferta } from '../models/Terreno';

// Obtener todos los terrenos (público, con filtros)
export const getTerrenos = async (
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    const {
      page = 1,
      limit = 10,
      estado,
      zonificacion,
      tipo_oferta,
      precio_min,
      precio_max,
      area_min,
      area_max,
      distrito,
      verificado,
      busqueda,
      ordenar = 'createdAt',
      orden = 'DESC',
    } = req.query;

    const where: any = {};
    
    // Solo mostrar terrenos disponibles por defecto
    if (estado) {
      where.estado = estado;
    } else {
      where.estado = EstadoTerreno.DISPONIBLE;
    }

    if (zonificacion) where.zonificacion = zonificacion;
    if (tipo_oferta) where.tipo_oferta = tipo_oferta;
    if (distrito) where.distrito = { [Op.like]: `%${distrito}%` };
    if (verificado === 'true') where.verificado = true;

    if (precio_min || precio_max) {
      where.precio_total = {};
      if (precio_min) where.precio_total[Op.gte] = Number(precio_min);
      if (precio_max) where.precio_total[Op.lte] = Number(precio_max);
    }

    if (area_min || area_max) {
      where.area_m2 = {};
      if (area_min) where.area_m2[Op.gte] = Number(area_min);
      if (area_max) where.area_m2[Op.lte] = Number(area_max);
    }

    if (busqueda) {
      where[Op.or] = [
        { titulo: { [Op.like]: `%${busqueda}%` } },
        { descripcion: { [Op.like]: `%${busqueda}%` } },
        { direccion: { [Op.like]: `%${busqueda}%` } },
      ];
    }

    const offset = (Number(page) - 1) * Number(limit);

    const { count, rows } = await Terreno.findAndCountAll({
      where,
      include: [
        {
          model: User,
          as: 'propietario',
          attributes: ['id', 'nombre', 'apellido', 'email'],
        },
      ],
      limit: Number(limit),
      offset,
      order: [[String(ordenar), String(orden)]],
    });

    res.json({
      success: true,
      data: {
        terrenos: rows,
        pagination: {
          total: count,
          page: Number(page),
          limit: Number(limit),
          totalPages: Math.ceil(count / Number(limit)),
        },
      },
    });
  } catch (error) {
    next(error);
  }
};

// Obtener un terreno por ID
export const getTerrenoById = async (
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    const { id } = req.params;

    const terreno = await Terreno.findByPk(id, {
      include: [
        {
          model: User,
          as: 'propietario',
          attributes: ['id', 'nombre', 'apellido', 'email', 'telefono'],
        },
      ],
    });

    if (!terreno) {
      throw new AppError('Terreno no encontrado', 404);
    }

    // Incrementar visitas
    await terreno.increment('visitas');

    res.json({
      success: true,
      data: terreno,
    });
  } catch (error) {
    next(error);
  }
};

// Crear un nuevo terreno (requiere autenticación)
export const createTerreno = async (
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      throw new AppError('Errores de validación', 400, errors.array());
    }

    const userId = (req as any).user.id;
    const userRol = (req as any).user.rol;

    // Solo VENDEDOR y ADMIN pueden crear terrenos
    if (userRol !== 'VENDEDOR' && userRol !== 'ADMIN') {
      throw new AppError('No tienes permiso para publicar terrenos', 403);
    }

    const {
      titulo,
      descripcion,
      area_m2,
      precio_total,
      direccion,
      distrito,
      provincia,
      departamento,
      coordenadas_lat,
      coordenadas_lng,
      zonificacion,
      servicios_disponibles,
      caracteristicas,
      estado_legal,
      partida_registral,
      codigo_catastral,
      tipo_oferta,
      imagenes,
      documentos,
      video_url,
    } = req.body;

    const terreno = await Terreno.create({
      titulo,
      descripcion,
      area_m2,
      precio_total,
      direccion,
      distrito,
      provincia: provincia || 'Huaral',
      departamento: departamento || 'Lima',
      coordenadas_lat,
      coordenadas_lng,
      zonificacion,
      servicios_disponibles,
      caracteristicas,
      estado_legal,
      partida_registral,
      codigo_catastral,
      tipo_oferta: tipo_oferta || TipoOferta.VENTA,
      imagenes,
      documentos,
      video_url,
      propietario_id: userId,
      estado: EstadoTerreno.DISPONIBLE,
      verificado: false,
    });

    res.status(201).json({
      success: true,
      message: 'Terreno publicado exitosamente',
      data: terreno,
    });
  } catch (error) {
    next(error);
  }
};

// Actualizar un terreno
export const updateTerreno = async (
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      throw new AppError('Errores de validación', 400, errors.array());
    }

    const { id } = req.params;
    const userId = (req as any).user.id;
    const userRol = (req as any).user.rol;

    const terreno = await Terreno.findByPk(id);
    if (!terreno) {
      throw new AppError('Terreno no encontrado', 404);
    }

    // Solo el propietario o ADMIN pueden editar
    if (terreno.propietario_id !== userId && userRol !== 'ADMIN') {
      throw new AppError('No tienes permiso para editar este terreno', 403);
    }

    const {
      titulo,
      descripcion,
      area_m2,
      precio_total,
      direccion,
      distrito,
      provincia,
      departamento,
      coordenadas_lat,
      coordenadas_lng,
      zonificacion,
      servicios_disponibles,
      caracteristicas,
      estado_legal,
      partida_registral,
      codigo_catastral,
      tipo_oferta,
      imagenes,
      documentos,
      video_url,
      estado,
    } = req.body;

    await terreno.update({
      titulo: titulo ?? terreno.titulo,
      descripcion: descripcion ?? terreno.descripcion,
      area_m2: area_m2 ?? terreno.area_m2,
      precio_total: precio_total ?? terreno.precio_total,
      direccion: direccion ?? terreno.direccion,
      distrito: distrito ?? terreno.distrito,
      provincia: provincia ?? terreno.provincia,
      departamento: departamento ?? terreno.departamento,
      coordenadas_lat: coordenadas_lat ?? terreno.coordenadas_lat,
      coordenadas_lng: coordenadas_lng ?? terreno.coordenadas_lng,
      zonificacion: zonificacion ?? terreno.zonificacion,
      servicios_disponibles: servicios_disponibles ?? terreno.servicios_disponibles,
      caracteristicas: caracteristicas ?? terreno.caracteristicas,
      estado_legal: estado_legal ?? terreno.estado_legal,
      partida_registral: partida_registral ?? terreno.partida_registral,
      codigo_catastral: codigo_catastral ?? terreno.codigo_catastral,
      tipo_oferta: tipo_oferta ?? terreno.tipo_oferta,
      imagenes: imagenes ?? terreno.imagenes,
      documentos: documentos ?? terreno.documentos,
      video_url: video_url ?? terreno.video_url,
      estado: estado ?? terreno.estado,
    });

    res.json({
      success: true,
      message: 'Terreno actualizado exitosamente',
      data: terreno,
    });
  } catch (error) {
    next(error);
  }
};

// Eliminar un terreno (soft delete - cambiar estado a INACTIVO)
export const deleteTerreno = async (
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    const { id } = req.params;
    const userId = (req as any).user.id;
    const userRol = (req as any).user.rol;

    const terreno = await Terreno.findByPk(id);
    if (!terreno) {
      throw new AppError('Terreno no encontrado', 404);
    }

    // Solo el propietario o ADMIN pueden eliminar
    if (terreno.propietario_id !== userId && userRol !== 'ADMIN') {
      throw new AppError('No tienes permiso para eliminar este terreno', 403);
    }

    await terreno.update({ estado: EstadoTerreno.INACTIVO });

    res.json({
      success: true,
      message: 'Terreno eliminado exitosamente',
    });
  } catch (error) {
    next(error);
  }
};

// Obtener terrenos del usuario autenticado
export const getMisTerrenos = async (
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    const userId = (req as any).user.id;
    const { page = 1, limit = 10, estado } = req.query;

    const where: any = { propietario_id: userId };
    if (estado) where.estado = estado;

    const offset = (Number(page) - 1) * Number(limit);

    const { count, rows } = await Terreno.findAndCountAll({
      where,
      limit: Number(limit),
      offset,
      order: [['createdAt', 'DESC']],
    });

    res.json({
      success: true,
      data: {
        terrenos: rows,
        pagination: {
          total: count,
          page: Number(page),
          limit: Number(limit),
          totalPages: Math.ceil(count / Number(limit)),
        },
      },
    });
  } catch (error) {
    next(error);
  }
};

// Verificar un terreno (solo ADMIN u OPERADOR)
export const verificarTerreno = async (
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    const { id } = req.params;
    const userId = (req as any).user.id;
    const userRol = (req as any).user.rol;

    if (userRol !== 'ADMIN' && userRol !== 'OPERADOR') {
      throw new AppError('No tienes permiso para verificar terrenos', 403);
    }

    const terreno = await Terreno.findByPk(id);
    if (!terreno) {
      throw new AppError('Terreno no encontrado', 404);
    }

    await terreno.update({
      verificado: true,
      verificado_por: userId,
      fecha_verificacion: new Date(),
    });

    res.json({
      success: true,
      message: 'Terreno verificado exitosamente',
      data: terreno,
    });
  } catch (error) {
    next(error);
  }
};

// Estadísticas de terrenos (para dashboard)
export const getEstadisticas = async (
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    const userId = (req as any).user?.id;
    const userRol = (req as any).user?.rol;

    const stats: any = {};

    if (userRol === 'ADMIN' || userRol === 'OPERADOR') {
      // Estadísticas globales para admin/operador
      stats.total = await Terreno.count();
      stats.disponibles = await Terreno.count({ where: { estado: EstadoTerreno.DISPONIBLE } });
      stats.vendidos = await Terreno.count({ where: { estado: EstadoTerreno.VENDIDO } });
      stats.verificados = await Terreno.count({ where: { verificado: true } });
      stats.pendientes_verificacion = await Terreno.count({ where: { verificado: false, estado: EstadoTerreno.DISPONIBLE } });
    } else if (userRol === 'VENDEDOR') {
      // Estadísticas del vendedor
      stats.mis_terrenos = await Terreno.count({ where: { propietario_id: userId } });
      stats.disponibles = await Terreno.count({ where: { propietario_id: userId, estado: EstadoTerreno.DISPONIBLE } });
      stats.vendidos = await Terreno.count({ where: { propietario_id: userId, estado: EstadoTerreno.VENDIDO } });
      stats.verificados = await Terreno.count({ where: { propietario_id: userId, verificado: true } });
    } else {
      // Estadísticas públicas
      stats.total_disponibles = await Terreno.count({ where: { estado: EstadoTerreno.DISPONIBLE } });
      stats.verificados = await Terreno.count({ where: { verificado: true, estado: EstadoTerreno.DISPONIBLE } });
    }

    res.json({
      success: true,
      data: stats,
    });
  } catch (error) {
    next(error);
  }
};
