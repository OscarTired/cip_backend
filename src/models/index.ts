import User from './User';
import Terreno from './Terreno';
import Empresa from './Empresa';
import Notificacion from './Notificacion';

// Definir asociaciones
User.hasMany(Terreno, { foreignKey: 'propietario_id', as: 'terrenos' });
Terreno.belongsTo(User, { foreignKey: 'propietario_id', as: 'propietario' });

User.hasMany(Empresa, { foreignKey: 'usuario_id', as: 'empresas' });
Empresa.belongsTo(User, { foreignKey: 'usuario_id', as: 'usuario' });

User.hasMany(Notificacion, { foreignKey: 'usuario_id', as: 'notificaciones' });
Notificacion.belongsTo(User, { foreignKey: 'usuario_id', as: 'usuario' });

export { User, Terreno, Empresa, Notificacion };

export default {
  User,
  Terreno,
  Empresa,
  Notificacion,
};
