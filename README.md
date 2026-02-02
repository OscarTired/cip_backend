# SMART CHANCAY - Backend

![Node.js](https://img.shields.io/badge/Node.js-18+-339933?logo=node.js&logoColor=white)
![Express](https://img.shields.io/badge/Express-4.x-000000?logo=express&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-5.x-3178C6?logo=typescript&logoColor=white)
![MySQL](https://img.shields.io/badge/MySQL-8.0-4479A1?logo=mysql&logoColor=white)

API REST para el sistema de compra/venta de terrenos en la ZEEP de Chancay.

## Instalacion

```bash
npm install
cp .env.example .env
# Editar .env con tus credenciales
```

## Desarrollo

```bash
npm run dev
```

> [!NOTE]
> El servidor corre en `http://localhost:5000`. Sequelize sincroniza las tablas automaticamente en modo desarrollo.

## Endpoints Disponibles

### Autenticacion (`/api/auth`)
| Metodo | Ruta | Estado |
|--------|------|--------|
| POST | `/register` | Disponible |
| POST | `/login` | Disponible |
| GET | `/verify-email` | Disponible |
| GET | `/me` | Disponible |

### Terrenos (`/api/terrenos`)
| Metodo | Ruta | Estado |
|--------|------|--------|
| GET | `/` | Disponible (publico) |
| GET | `/:id` | Disponible (publico) |
| POST | `/` | Disponible (VENDEDOR) |
| PUT | `/:id` | Disponible (propietario) |
| DELETE | `/:id` | Disponible (propietario) |
| GET | `/usuario/mis-terrenos` | Disponible (autenticado) |
| PATCH | `/:id/verificar` | Disponible (ADMIN/OPERADOR) |

## Modelos Activos

- `User` - Usuarios del sistema
- `Terreno` - Terrenos publicados
- `Empresa` - Empresas registradas
- `Notificacion` - Notificaciones

## Pendiente

- [ ] Modelo Transaccion
- [ ] Modelo ActivoFijo
- [ ] Modelo ProveedorLocal
- [ ] Validador CIIU (Ley 32449)
- [ ] Motor de Matching

## Estructura

```
src/
├── config/          # Configuracion DB
├── models/          # User, Terreno, Empresa, Notificacion
├── controllers/     # authController, terrenoController
├── routes/          # authRoutes, terrenoRoutes
├── middlewares/     # auth, role, errorHandler
├── services/        # emailService (Resend)
└── utils/           # validators, helpers
```

> [!CAUTION]
> No subir el archivo `.env` al repositorio. Contiene credenciales sensibles.
