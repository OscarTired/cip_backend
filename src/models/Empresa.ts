import { DataTypes, Model, Optional } from 'sequelize';
import sequelize from '../config/database';

export enum EstadoCompliance {
  CUMPLE = 'CUMPLE',
  NO_CUMPLE = 'NO_CUMPLE',
  EN_REVISION = 'EN_REVISION',
  PENDIENTE = 'PENDIENTE',
  EXENTO = 'EXENTO',
}

export enum EstadoEmpresa {
  ACTIVO = 'ACTIVO',
  INACTIVO = 'INACTIVO',
  SUSPENDIDO = 'SUSPENDIDO',
  RECHAZADO = 'RECHAZADO',
}

interface EmpresaAttributes {
  id: number;
  razon_social: string;
  nombre_comercial?: string;
  ruc: string;
  ciiu_principal: string;
  ciiu_secundarios?: string[];
  actividad_economica: string;
  descripcion_actividad?: string;
  ciiu_validado: boolean;
  ciiu_permitido?: boolean;
  motivo_rechazo?: string;
  usuario_id: number;
  representante_legal?: string;
  cargo_representante?: string;
  dni_representante?: string;
  email_empresa?: string;
  telefono_empresa?: string;
  direccion_fiscal?: string;
  inversion_actual_uit: number;
  inversion_requerida_uit: number;
  fecha_inicio_operaciones?: Date;
  fecha_limite_inversion?: Date;
  porcentaje_inversion?: number;
  estado_compliance: EstadoCompliance;
  ultima_revision_compliance?: Date;
  proxima_revision_compliance?: Date;
  anio_inicio_beneficios?: number;
  tasa_ir_actual?: number;
  estado: EstadoEmpresa;
  createdAt?: Date;
  updatedAt?: Date;
}

interface EmpresaCreationAttributes extends Optional<EmpresaAttributes,
  'id' | 'nombre_comercial' | 'ciiu_secundarios' | 'descripcion_actividad' |
  'ciiu_validado' | 'ciiu_permitido' | 'motivo_rechazo' | 'representante_legal' |
  'cargo_representante' | 'dni_representante' | 'email_empresa' | 'telefono_empresa' |
  'direccion_fiscal' | 'inversion_actual_uit' | 'inversion_requerida_uit' |
  'fecha_inicio_operaciones' | 'fecha_limite_inversion' | 'porcentaje_inversion' |
  'estado_compliance' | 'ultima_revision_compliance' | 'proxima_revision_compliance' |
  'anio_inicio_beneficios' | 'tasa_ir_actual' | 'estado'
> {}

class Empresa extends Model<EmpresaAttributes, EmpresaCreationAttributes> implements EmpresaAttributes {
  public id!: number;
  public razon_social!: string;
  public nombre_comercial?: string;
  public ruc!: string;
  public ciiu_principal!: string;
  public ciiu_secundarios?: string[];
  public actividad_economica!: string;
  public descripcion_actividad?: string;
  public ciiu_validado!: boolean;
  public ciiu_permitido?: boolean;
  public motivo_rechazo?: string;
  public usuario_id!: number;
  public representante_legal?: string;
  public cargo_representante?: string;
  public dni_representante?: string;
  public email_empresa?: string;
  public telefono_empresa?: string;
  public direccion_fiscal?: string;
  public inversion_actual_uit!: number;
  public inversion_requerida_uit!: number;
  public fecha_inicio_operaciones?: Date;
  public fecha_limite_inversion?: Date;
  public porcentaje_inversion?: number;
  public estado_compliance!: EstadoCompliance;
  public ultima_revision_compliance?: Date;
  public proxima_revision_compliance?: Date;
  public anio_inicio_beneficios?: number;
  public tasa_ir_actual?: number;
  public estado!: EstadoEmpresa;
  public readonly createdAt!: Date;
  public readonly updatedAt!: Date;

  // Método para calcular tasa IR según Art. 14 Ley 32449
  public calcularTasaIR(): number {
    if (!this.fecha_inicio_operaciones) return 29.5; // Tasa general
    
    const hoy = new Date();
    const inicio = new Date(this.fecha_inicio_operaciones);
    const aniosOperacion = (hoy.getTime() - inicio.getTime()) / (365.25 * 24 * 60 * 60 * 1000);
    
    if (aniosOperacion <= 5) return 0;
    if (aniosOperacion <= 10) return 7.5;
    if (aniosOperacion <= 15) return 10;
    if (aniosOperacion <= 20) return 12.5;
    if (aniosOperacion <= 25) return 15;
    return 29.5; // Después de 25 años, tasa general
  }
}

Empresa.init(
  {
    id: {
      type: DataTypes.INTEGER,
      autoIncrement: true,
      primaryKey: true,
    },
    razon_social: {
      type: DataTypes.STRING(200),
      allowNull: false,
    },
    nombre_comercial: {
      type: DataTypes.STRING(200),
      allowNull: true,
    },
    ruc: {
      type: DataTypes.STRING(11),
      allowNull: false,
      unique: true,
    },
    ciiu_principal: {
      type: DataTypes.STRING(10),
      allowNull: false,
    },
    ciiu_secundarios: {
      type: DataTypes.JSON,
      allowNull: true,
    },
    actividad_economica: {
      type: DataTypes.STRING(255),
      allowNull: false,
    },
    descripcion_actividad: {
      type: DataTypes.TEXT,
      allowNull: true,
    },
    ciiu_validado: {
      type: DataTypes.BOOLEAN,
      defaultValue: false,
    },
    ciiu_permitido: {
      type: DataTypes.BOOLEAN,
      allowNull: true,
    },
    motivo_rechazo: {
      type: DataTypes.TEXT,
      allowNull: true,
    },
    usuario_id: {
      type: DataTypes.INTEGER,
      allowNull: false,
    },
    representante_legal: {
      type: DataTypes.STRING(200),
      allowNull: true,
    },
    cargo_representante: {
      type: DataTypes.STRING(100),
      allowNull: true,
    },
    dni_representante: {
      type: DataTypes.STRING(20),
      allowNull: true,
    },
    email_empresa: {
      type: DataTypes.STRING(255),
      allowNull: true,
    },
    telefono_empresa: {
      type: DataTypes.STRING(20),
      allowNull: true,
    },
    direccion_fiscal: {
      type: DataTypes.STRING(255),
      allowNull: true,
    },
    inversion_actual_uit: {
      type: DataTypes.DECIMAL(12, 2),
      defaultValue: 0,
    },
    inversion_requerida_uit: {
      type: DataTypes.DECIMAL(12, 2),
      defaultValue: 2000,
    },
    fecha_inicio_operaciones: {
      type: DataTypes.DATEONLY,
      allowNull: true,
    },
    fecha_limite_inversion: {
      type: DataTypes.DATEONLY,
      allowNull: true,
    },
    porcentaje_inversion: {
      type: DataTypes.VIRTUAL,
      get() {
        const actual = Number(this.getDataValue('inversion_actual_uit')) || 0;
        const requerida = Number(this.getDataValue('inversion_requerida_uit')) || 2000;
        return requerida > 0 ? (actual / requerida) * 100 : 0;
      },
    },
    estado_compliance: {
      type: DataTypes.ENUM(...Object.values(EstadoCompliance)),
      defaultValue: EstadoCompliance.PENDIENTE,
    },
    ultima_revision_compliance: {
      type: DataTypes.DATE,
      allowNull: true,
    },
    proxima_revision_compliance: {
      type: DataTypes.DATE,
      allowNull: true,
    },
    anio_inicio_beneficios: {
      type: DataTypes.INTEGER,
      allowNull: true,
    },
    tasa_ir_actual: {
      type: DataTypes.DECIMAL(5, 2),
      allowNull: true,
    },
    estado: {
      type: DataTypes.ENUM(...Object.values(EstadoEmpresa)),
      defaultValue: EstadoEmpresa.ACTIVO,
    },
  },
  {
    sequelize,
    tableName: 'empresas',
    timestamps: true,
    indexes: [
      { fields: ['ruc'], unique: true },
      { fields: ['ciiu_principal'] },
      { fields: ['usuario_id'] },
      { fields: ['estado'] },
      { fields: ['estado_compliance'] },
      { fields: ['ciiu_permitido'] },
    ],
  }
);

export default Empresa;
