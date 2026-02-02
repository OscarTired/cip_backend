import { DataTypes, Model, Optional } from 'sequelize';
import sequelize from '../config/database';

export enum UserRole {
  ADMIN = 'ADMIN',
  VENDEDOR = 'VENDEDOR',
  COMPRADOR = 'COMPRADOR',
  OPERADOR = 'OPERADOR'
}

export enum UserEstado {
  ACTIVO = 'ACTIVO',
  INACTIVO = 'INACTIVO',
  SUSPENDIDO = 'SUSPENDIDO'
}

interface UserAttributes {
  id: number;
  email: string;
  password_hash: string;
  nombre: string;
  apellido: string;
  telefono?: string;
  dni?: string;
  rol: UserRole;
  email_verificado: boolean;
  token_verificacion?: string;
  estado: UserEstado;
  createdAt?: Date;
  updatedAt?: Date;
}

interface UserCreationAttributes extends Optional<UserAttributes, 'id' | 'email_verificado' | 'estado'> {}

class User extends Model<UserAttributes, UserCreationAttributes> implements UserAttributes {
  public id!: number;
  public email!: string;
  public password_hash!: string;
  public nombre!: string;
  public apellido!: string;
  public telefono?: string;
  public dni?: string;
  public rol!: UserRole;
  public email_verificado!: boolean;
  public token_verificacion?: string;
  public estado!: UserEstado;

  public readonly createdAt!: Date;
  public readonly updatedAt!: Date;

  public get nombreCompleto(): string {
    return `${this.nombre} ${this.apellido}`;
  }
}

User.init(
  {
    id: {
      type: DataTypes.INTEGER,
      autoIncrement: true,
      primaryKey: true,
    },
    email: {
      type: DataTypes.STRING(255),
      allowNull: false,
      unique: true,
      validate: {
        isEmail: true,
      },
    },
    password_hash: {
      type: DataTypes.STRING(255),
      allowNull: false,
    },
    nombre: {
      type: DataTypes.STRING(100),
      allowNull: false,
    },
    apellido: {
      type: DataTypes.STRING(100),
      allowNull: false,
    },
    telefono: {
      type: DataTypes.STRING(20),
      allowNull: true,
    },
    dni: {
      type: DataTypes.STRING(20),
      allowNull: true,
    },
    rol: {
      type: DataTypes.ENUM(...Object.values(UserRole)),
      allowNull: false,
    },
    email_verificado: {
      type: DataTypes.BOOLEAN,
      defaultValue: false,
    },
    token_verificacion: {
      type: DataTypes.STRING(255),
      allowNull: true,
    },
    estado: {
      type: DataTypes.ENUM(...Object.values(UserEstado)),
      defaultValue: UserEstado.ACTIVO,
    },
  },
  {
    sequelize,
    tableName: 'users',
    timestamps: true,
    indexes: [
      { fields: ['email'] },
      { fields: ['rol'] },
      { fields: ['estado'] },
    ],
  }
);

export default User;
