# BiblioESFOT

## Sistema de Gestión de Biblioteca ESFOT

### Descripción del proyecto

BiblioESFOT es un sistema web desarrollado para facilitar la gestión de los procesos de una biblioteca de la Escuela de Formación de Tecnólogos (ESFOT). Permite administrar usuarios y acceder a los servicios bibliotecarios.

El proyecto utiliza una arquitectura cliente-servidor, con el frontend y el backend organizados por separado.

## Tecnologías utilizadas

### Frontend

- **React:** Biblioteca para desarrollar la interfaz de usuario.
- **Vite:** Herramienta para ejecutar y construir el frontend.
- **JavaScript:** Lenguaje utilizado en la aplicación.
- **CSS:** Utilizado para los estilos de la interfaz.

### Backend

- **Node.js:** Entorno de ejecución de JavaScript.
- **Express:** Framework para desarrollar el servidor y las API.
- **MongoDB:** Base de datos para almacenar la información del sistema.
- **JWT:** Tecnología utilizada para la autenticación y autorización.

## Estructura del proyecto

```text
BiblioESFOT/
├── backend/
│   ├── src/
│   ├── package.json
│   └── .env.example
├── frontend/
│   ├── src/
│   ├── package.json
│   └── .env.example
├── .gitignore
└── README.md
```

## Requisitos previos

- Node.js
- npm
- MongoDB
- Git

## Instalación y ejecución

### 1. Clonar el repositorio

```bash
git clone https://github.com/Victorstalin64/BiblioESFOT.git
cd BiblioESFOT
```

### 2. Configurar el backend

En una terminal, ingresar a la carpeta del backend e instalar las dependencias:

```bash
cd backend
npm install
```

Crear un archivo `.env` tomando como referencia `.env.example` y configurar las variables necesarias para la conexión a MongoDB, autenticación y envío de correos.

Iniciar el servidor:

```bash
npm run dev
```

### 3. Configurar el frontend

En otra terminal, ingresar a la carpeta del frontend e instalar las dependencias:

```bash
cd frontend
npm install
```

Opcionalmente, crear un archivo `.env` tomando como referencia `.env.example`. La variable `VITE_BACKEND_URL` permite configurar la URL de la API. Por defecto, el frontend utiliza:

```env
VITE_BACKEND_URL=http://localhost:3000/api
```

Iniciar la aplicación:

```bash
npm run dev
```

Vite mostrará en la terminal la dirección local para abrir el frontend.

## Validación y compilación

Desde la carpeta `frontend`, se pueden ejecutar estos comandos:

```bash
npm run lint
npm run build
```

## Seguridad

El proyecto incorpora mecanismos como:

- Autenticación mediante JWT.
- Protección de rutas privadas.
- Uso de variables de entorno para la configuración y los datos sensibles.
- Exclusión de los archivos `.env` del repositorio mediante `.gitignore`.

No publiques archivos `.env` ni credenciales reales en el repositorio.

## Metodología de desarrollo

El proyecto se desarrolla siguiendo la metodología ágil **Scrum**, organizando el trabajo en sprints y dividiendo las funcionalidades en tareas.

## Repositorio

**GitHub:** https://github.com/Victorstalin64/BiblioESFOT

## Autores

- Victor Calapaqui
- Lizbeth Sanchez

**Institución:** Escuela de Formación de Tecnólogos (ESFOT)  
**Proyecto académico**
