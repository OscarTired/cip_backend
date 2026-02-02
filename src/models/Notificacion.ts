import { DataTypes, Model, Optional } from 'sequelize';
import sequelize from '../config/database';

export enum TipoNotificacion {
  NUEVO_TERRENO = 'NUEVO_TERRENO',
  MATCH_ENCONTRADO = 'MATCH_ENCONTRADO',
  SOLICITUD_RECIBIDA = 'SOLICITUD_RECIBIDA',
  TRANSACCION_ACTUALIZADA = 'TRANSACCION_ACTUALIZADA',
  COMPLIANCE_ALERTA = 'COMPLIANCE_ALERTA',
  INVERSION_ALERTA = 'INVERSION_ALERTA',
  VERIFICACION_COMPLETADA = 'VERIFICACION_COMPLETADA',
  MENSAJE = 'MENSAJE',
  SISTEMA = 'SISTEMA',
}

export enum PrioridadNotificacion {
  ALTA = 'ALTA',
  MEDIA = 'MEDIA',
  BAJA = 'BAJA',
}

interface NotificacionAttributes {
  id: number;
  usuario_id: number;
  tipo: TipoNotificacion;
  titulo: string;
  mensaje: string;
  entidad_tipo?: string;
  entidad_id?: number;
  url_accion?: string;
  leida: boolean;
  fecha_lectura?: Date;
  prioridad: PrioridadNotificacion;
  createdAt?: Date;
}

interface NotificacionCreationAttributes extends Optional<NotificacionAttributes,
  'id' | 'entidad_tipo' | 'entidad_id' | 'url_accion' | 'leida' | 'fecha_lectura' | 'prioridad'
> {}

class Notificacion extends Model<NotificacionAttributes, NotificacionCreationAttributes> implements NotificacionAttributes {
  public id!: number;
  public usuario_id!: number;
  public tipo!: TipoNotificacion;
  public titulo!: string;
  public mensaje!: string;
  public entidad_tipo?: string;
  public entidad_id?: number;
  public url_accion?: string;
  public leida!: boolean;
  public fecha_lectura?: Date;
  public prioridad!: PrioridadNotificacion;
  public readonly createdAt!: Date;
}

Notificacion.init(
  {
    id: {
      type: DataTypes.INTEGER,
      autoIncrement: true,
      primaryKey: true,
    },
    usuario_id: {
      type: DataTypes.INTEGER,
      allowNull: false,
    },
    tipo: {
      type: DataTypes.ENUM(...Object.values(TipoNotificacion)),
      allowNull: false,
    },
    titulo: {
      type: DataTypes.STRING(200),
      allowNull: false,
    },
    mensaje: {
      type: DataTypes.TEXT,
      allowNull: false,
    },
    entidad_tipo: {
      type: DataTypes.STRING(50),
      allowNull: true,
    },
    entidad_id: {
      type: DataTypes.INTEGER,
      allowNull: true,
    },
    url_accion: {
      type: DataTypes.STRING(500),
      allowNull: true,
    },
    leida: {
      type: DataTypes.BOOLEAN,
      defaultValue: false,
    },
    fecha_lectura: {
      type: DataTypes.DATE,
      allowNull: true,
    },
    prioridad: {
      type: DataTypes.ENUM(...Object.values(PrioridadNotificacion)),
      defaultValue: PrioridadNotificacion.MEDIA,
    },
  },
  {
    sequelize,
    tableName: 'notificaciones',
    timestamps: true,
    updatedAt: false,
    indexes: [
      { fields: ['usuario_id'] },
      { fields: ['leida'] },
      { fields: ['tipo'] },
      { fields: ['createdAt'] },
    ],
  }
);

export default Notificacion;
