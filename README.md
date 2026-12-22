# BiblioEsfot

**Sistema web para la gestión de la biblioteca de la Escuela de Formación de Tecnólogos (ESFOT) de la Escuela Politécnica Nacional.**

BiblioEsfot es el proyecto académico orientado a apoyar la gestión de los usuarios y los servicios de la biblioteca de la facultad. Esta versión conserva la base tecnológica y la estructura Full Stack del proyecto de referencia; los módulos bibliotecarios se desarrollarán progresivamente siguiendo Scrum.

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
| Backend | Node.js, Express, MongoDB con Mongoose, JWT, bcryptjs, Nodemailer |
| Frontend | React, Vite, Tailwind CSS, React Router, Zustand, React Hook Form, Axios, React Toastify |
| Control de versiones | Git y GitHub |

## Estructura del proyecto

```text
BiblioEsfot/
├── backend/
│   └── src/
│       ├── config/
│       ├── controllers/
│       ├── helpers/
│       ├── middlewares/
│       ├── models/
│       ├── routers/
│       ├── scripts/
│       ├── database.js
│       ├── server.js
│       └── index.js
└── frontend/
    └── src/
        ├── components/
        ├── context/
        ├── hooks/
        ├── layout/
        ├── pages/
        └── routes/
```

## Requisitos previos

- Node.js (versión LTS)
- Git
- MongoDB local o MongoDB Atlas
- Cuenta de correo para el envío de mensajes

## Instalación y ejecución local

### 1. Backend

```bash
cd backend
npm install
```

Crea un archivo `.env` a partir de `.env.example` y configura tus credenciales: 

```env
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

Inicia el servidor:

```bash
npm run dev
```

### 2. Frontend

En otra terminal: 

```bash
cd frontend
npm install
```

Crea un archivo `.env` dentro de `frontend` con: 

```env
VITE_BACKEND_URL=http://localhost:3000/api
```

Inicia la aplicación:

```bash
npm run dev
```

El frontend estará disponible en `http://localhost:5173`.

## Desarrollo con Scrum

El proyecto se desarrollará por sprints. La base actual incluye autenticación, gestión de cuenta y los formularios de perfil y contraseña, además del registro de usuarios contemplado en el trabajo académico. Los módulos propios de biblioteca (por ejemplo, catálogo, préstamos y devoluciones) se incorporarán en los siguientes incrementos, según los requerimientos definidos para el proyecto.

## Seguridad

No subas archivos `.env`, contraseñas, tokens ni credenciales a GitHub. Utiliza `.env.example` únicamente con nombres de variables y valores de ejemplo.
