import { DataTypes, Model, Optional } from 'sequelize';
import sequelize from '../config/database';

export enum Zonificacion {
  I1 = 'I-1',
  I2 = 'I-2',
  I3 = 'I-3',
  I4 = 'I-4',
  ZHR = 'ZHR',
  COMERCIAL = 'COMERCIAL',
  MIXTO = 'MIXTO',
}

export enum EstadoLegal {
  SANEADO = 'SANEADO',
  EN_PROCESO = 'EN_PROCESO',
  LITIGIO = 'LITIGIO',
  SIN_SANEAR = 'SIN_SANEAR',
}

export enum EstadoTerreno {
  DISPONIBLE = 'DISPONIBLE',
  RESERVADO = 'RESERVADO',
  VENDIDO = 'VENDIDO',
  ALQUILADO = 'ALQUILADO',
  INACTIVO = 'INACTIVO',
}

export enum TipoOferta {
  VENTA = 'VENTA',
  ALQUILER = 'ALQUILER',
  AMBOS = 'AMBOS',
}

interface TerrenoAttributes {
  id: number;
  titulo: string;
  descripcion?: string;
  area_m2: number;
  precio_total: number;
  precio_m2?: number;
  direccion?: string;
  distrito: string;
  provincia: string;
  departamento: string;
  coordenadas_lat?: number;
  coordenadas_lng?: number;
  zonificacion: Zonificacion;
  servicios_disponibles?: object;
  caracteristicas?: object;
  estado_legal: EstadoLegal;
  partida_registral?: string;
  codigo_catastral?: string;
  verificado: boolean;
  fecha_verificacion?: Date;
  verificado_por?: number;
  propietario_id: number;
  estado: EstadoTerreno;
  tipo_oferta: TipoOferta;
  imagenes?: string[];
  documentos?: object[];
  video_url?: string;
  visitas: number;
  favoritos: number;
  createdAt?: Date;
  updatedAt?: Date;
}

interface TerrenoCreationAttributes extends Optional<TerrenoAttributes, 
  'id' | 'precio_m2' | 'descripcion' | 'direccion' | 'coordenadas_lat' | 'coordenadas_lng' |
  'servicios_disponibles' | 'caracteristicas' | 'partida_registral' | 'codigo_catastral' |
  'verificado' | 'fecha_verificacion' | 'verificado_por' | 'estado' | 'tipo_oferta' |
  'imagenes' | 'documentos' | 'video_url' | 'visitas' | 'favoritos' | 'estado_legal' |
  'provincia' | 'departamento'
> {}

class Terreno extends Model<TerrenoAttributes, TerrenoCreationAttributes> implements TerrenoAttributes {
  public id!: number;
  public titulo!: string;
  public descripcion?: string;
  public area_m2!: number;
  public precio_total!: number;
  public precio_m2?: number;
  public direccion?: string;
  public distrito!: string;
  public provincia!: string;
  public departamento!: string;
  public coordenadas_lat?: number;
  public coordenadas_lng?: number;
  public zonificacion!: Zonificacion;
  public servicios_disponibles?: object;
  public caracteristicas?: object;
  public estado_legal!: EstadoLegal;
  public partida_registral?: string;
  public codigo_catastral?: string;
  public verificado!: boolean;
  public fecha_verificacion?: Date;
  public verificado_por?: number;
  public propietario_id!: number;
  public estado!: EstadoTerreno;
  public tipo_oferta!: TipoOferta;
  public imagenes?: string[];
  public documentos?: object[];
  public video_url?: string;
  public visitas!: number;
  public favoritos!: number;
  public readonly createdAt!: Date;
  public readonly updatedAt!: Date;
}

Terreno.init(
  {
    id: {
      type: DataTypes.INTEGER,
      autoIncrement: true,
      primaryKey: true,
    },
    titulo: {
      type: DataTypes.STRING(200),
      allowNull: false,
    },
    descripcion: {
      type: DataTypes.TEXT,
      allowNull: true,
    },
    area_m2: {
      type: DataTypes.DECIMAL(12, 2),
      allowNull: false,
    },
    precio_total: {
      type: DataTypes.DECIMAL(15, 2),
      allowNull: false,
    },
    precio_m2: {
      type: DataTypes.VIRTUAL,
      get() {
        const area = this.getDataValue('area_m2');
        const precio = this.getDataValue('precio_total');
        return area > 0 ? Number(precio) / Number(area) : 0;
      },
    },
    direccion: {
      type: DataTypes.STRING(255),
      allowNull: true,
    },
    distrito: {
      type: DataTypes.STRING(100),
      allowNull: false,
    },
    provincia: {
      type: DataTypes.STRING(100),
      allowNull: false,
      defaultValue: 'Huaral',
    },
    departamento: {
      type: DataTypes.STRING(100),
      allowNull: false,
      defaultValue: 'Lima',
    },
    coordenadas_lat: {
      type: DataTypes.DECIMAL(10, 8),
      allowNull: true,
    },
    coordenadas_lng: {
      type: DataTypes.DECIMAL(11, 8),
      allowNull: true,
    },
    zonificacion: {
      type: DataTypes.ENUM(...Object.values(Zonificacion)),
      allowNull: false,
    },
    servicios_disponibles: {
      type: DataTypes.JSON,
      allowNull: true,
    },
    caracteristicas: {
      type: DataTypes.JSON,
      allowNull: true,
    },
    estado_legal: {
      type: DataTypes.ENUM(...Object.values(EstadoLegal)),
      allowNull: false,
      defaultValue: EstadoLegal.EN_PROCESO,
    },
    partida_registral: {
      type: DataTypes.STRING(50),
      allowNull: true,
    },
    codigo_catastral: {
      type: DataTypes.STRING(50),
      allowNull: true,
    },
    verificado: {
      type: DataTypes.BOOLEAN,
      defaultValue: false,
    },
    fecha_verificacion: {
      type: DataTypes.DATE,
      allowNull: true,
    },
    verificado_por: {
      type: DataTypes.INTEGER,
      allowNull: true,
    },
    propietario_id: {
      type: DataTypes.INTEGER,
      allowNull: false,
    },
    estado: {
      type: DataTypes.ENUM(...Object.values(EstadoTerreno)),
      allowNull: false,
      defaultValue: EstadoTerreno.DISPONIBLE,
    },
    tipo_oferta: {
      type: DataTypes.ENUM(...Object.values(TipoOferta)),
      allowNull: false,
      defaultValue: TipoOferta.VENTA,
    },
    imagenes: {
      type: DataTypes.JSON,
      allowNull: true,
    },
    documentos: {
      type: DataTypes.JSON,
      allowNull: true,
    },
    video_url: {
      type: DataTypes.STRING(500),
      allowNull: true,
    },
    visitas: {
      type: DataTypes.INTEGER,
      defaultValue: 0,
    },
    favoritos: {
      type: DataTypes.INTEGER,
      defaultValue: 0,
    },
  },
  {
    sequelize,
    tableName: 'terrenos',
    timestamps: true,
    indexes: [
      { fields: ['estado'] },
      { fields: ['propietario_id'] },
      { fields: ['zonificacion'] },
      { fields: ['precio_total'] },
      { fields: ['area_m2'] },
      { fields: ['distrito'] },
      { fields: ['verificado'] },
    ],
  }
);

export default Terreno;
