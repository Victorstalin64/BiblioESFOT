# CupoEPN

**Desarrollo de un sistema web para la gestión de aforo y trazabilidad de ocupación de puestos en espacios de la EPN**

Sistema web que permite conocer en tiempo real qué puestos de un espacio de la Escuela Politécnica Nacional están libres, reservados u ocupados (en un esquema visto desde arriba, similar a la selección de asientos de un avión), y quién los utiliza. Este repositorio corresponde al prototipo web; en la etapa de titulación se integrarán el lector de huella dactilar, el sensor de la silla y el contador de ingreso.

## Integrantes

| Nombre | Rol |
|---|---|
| Victor Calapaqui | Scrum Master |
| Lizbeth Sanchez | Desarrollador |

**Asignatura:** Desarrollo de Aplicaciones Web
**Docente:** Ing. Byron Loarte
**Metodología:** Scrum

## Tecnologías

| Capa | Tecnologías |
|---|---|
| Backend | Node.js, Express 5, MongoDB con Mongoose, JWT, bcryptjs, Nodemailer, Socket.IO |
| Frontend | React 19 (Vite), Tailwind CSS 3, React Router, Zustand, React Hook Form, Axios, React Toastify |
| Despliegue | MongoDB Atlas, Render o Railway (backend), Vercel o Netlify (frontend) |
| Control de versiones | Git y GitHub |

## Estructura del repositorio

```
AforoEPN/
├── Aforo-Backend/
│   └── src/
│       ├── config/          # Configuración de Nodemailer
│       ├── controllers/     # Lógica de cada endpoint
│       ├── helpers/         # Creación de JWT y envío de correos
│       ├── middlewares/     # Verificación del token JWT
│       ├── models/          # Esquemas de Mongoose
│       ├── routers/         # Rutas de la API
│       ├── scripts/         # Utilidades (crear usuarios)
│       ├── database.js
│       ├── server.js
│       └── index.js
└── Aforo-Frontend/
    └── src/
        ├── components/      # Componentes reutilizables
        ├── context/         # Estado global de autenticación (Zustand)
        ├── hooks/           # useFetch (peticiones al backend)
        ├── layout/          # Diseños (autenticación y dashboard)
        ├── pages/           # Pantallas
        └── routes/          # Rutas protegidas
```

## Requisitos previos

- Node.js (versión LTS)
- Git
- Una base de datos MongoDB (local o en MongoDB Atlas)
- Una cuenta de correo para el envío de mensajes (Gmail con contraseña de aplicación o Mailtrap)

## Instalación y ejecución en local

### 1. Clonar el repositorio

```bash
git clone https://github.com/Victorstalin64/Aforo-EPN.git
cd Aforo-EPN
```

### 2. Backend

```bash
cd Aforo-Backend
npm i
```

Crea un archivo `.env` a partir de `.env.example`:

```
PORT=3000
MONGODB_URI=tu_cadena_de_conexion
JWT_SECRET=una_clave_larga_y_secreta

HOST_MAILTRAP=smtp.gmail.com
PORT_MAILTRAP=465
USER_MAILTRAP=tu_correo
PASSWORD_MAILTRAP=tu_contraseña_de_aplicacion
MAIL_FROM=tu_correo

URL_FRONTEND=http://localhost:5173
```

Ejecuta el servidor:

```bash
npm run dev
```

El backend queda disponible en `http://localhost:3000`.

### 3. Frontend

```bash
cd Aforo-Frontend
npm i
```

Crea un archivo `.env` en la raíz de `Aforo-Frontend`:

```
VITE_BACKEND_URL=http://localhost:3000/api
```

Ejecuta la aplicación:

```bash
npm run dev
```

El frontend queda disponible en `http://localhost:5173`.

### 4. Crear un administrador

Los usuarios que se registran desde la web siempre tienen el rol `estudiante`. Para crear un administrador ya confirmado, desde `Aforo-Backend`:

```bash
npm run seed -- Nombre Apellido correo@epn.edu.ec Clave12345 administrador
```

## API REST

Prefijo: `/api`

| Método | Ruta | Descripción | Acceso |
|---|---|---|---|
| POST | `/registro` | Registra un usuario y envía el correo de confirmación | Público |
| GET | `/confirmar/:token` | Confirma la cuenta con el token del correo | Público |
| POST | `/login` | Inicia sesión y devuelve el JWT | Público |
| POST | `/recuperarpassword` | Envía el correo para restablecer la contraseña | Público |
| GET | `/recuperarpassword/:token` | Comprueba que el token de recuperación sea válido | Público |
| POST | `/nuevopassword/:token` | Guarda la nueva contraseña | Público |
| GET | `/perfil` | Devuelve los datos del usuario autenticado | Privado (Bearer token) |

## Rutas del frontend

| Ruta | Pantalla |
|---|---|
| `/` | Página de inicio |
| `/login` | Inicio de sesión |
| `/register` | Registro |
| `/forgot` | Solicitud de recuperación de contraseña |
| `/confirm/:token` | Confirmación de cuenta |
| `/reset/:token` | Nueva contraseña |
| `/dashboard` | Panel del usuario (requiere sesión) |

## Planificación (Scrum)

### Sprint 0: Configuración inicial

- [x] Configuración del backend (Express, MongoDB, variables de entorno, estructura de carpetas)
- [x] Configuración del frontend (Vite, React, Tailwind, hook `useFetch`)
- [ ] Despliegue de la base de datos en MongoDB Atlas
- [ ] Despliegue del backend
- [ ] Despliegue del frontend

### Sprint 1: Gestión de cuenta

- [x] Registro (backend y frontend)
- [x] Confirmación de cuenta por correo
- [x] Login (backend y frontend)
- [x] Recuperación de contraseña (backend y frontend)

## Alcance del prototipo y trabajo futuro

Este semestre se desarrolla el sistema web. Los eventos que en la versión final enviará el hardware (huella en la mesa, sensor de la silla y contador de la puerta) se simularán desde el panel del administrador, usando los mismos endpoints que luego consumirá el dispositivo. Así, al integrar el hardware solo cambia quién envía los eventos.

> La huella dactilar es un dato biométrico sensible. En la etapa de titulación se almacenará únicamente el identificador de la plantilla (no la imagen) y se solicitará el consentimiento informado del usuario, conforme a la Ley Orgánica de Protección de Datos Personales del Ecuador.
