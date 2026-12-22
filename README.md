# BiblioESFOT

## Sistema de Gestión de Biblioteca ESFOT

### Descripción del proyecto

BiblioESFOT es un sistema web desarrollado para facilitar la gestión de los procesos de una biblioteca de la Escuela de Formación de Tecnólogos (ESFOT). El sistema permite administrar la información y ofrecer funcionalidades para la gestión de usuarios y los servicios bibliotecarios.

El proyecto está desarrollado con una arquitectura cliente-servidor, separando el frontend y el backend para facilitar su mantenimiento y desarrollo.

## Tecnologías utilizadas

### Frontend
- **React:** Biblioteca de JavaScript utilizada para desarrollar la interfaz de usuario.
- **Vite:** Herramienta para ejecutar y construir el proyecto frontend.
- **JavaScript:** Lenguaje de programación utilizado en la aplicación.
- **CSS:** Utilizado para los estilos y diseño de la interfaz.

### Backend
- **Node.js:** Entorno de ejecución de JavaScript.
- **Express:** Framework utilizado para desarrollar el servidor y las API.
- **MongoDB:** Base de datos NoSQL para almacenar la información del sistema.
- **JWT (JSON Web Token):** Tecnología utilizada para la autenticación y autorización de usuarios.

## Estructura del proyecto

```text
BiblioESFOT/
│
├── backend/
│   ├── src/
│   ├── package.json
│   ├── package-lock.json
│   ├── .env.example
│   └── .gitignore
│
├── frontend/
│   ├── src/
│   ├── package.json
│   ├── package-lock.json
│   └── .gitignore
│
├── .gitignore
└── README.md
```

## Requisitos previos

Para ejecutar el proyecto se necesita instalar:

- Node.js
- npm
- MongoDB
- Git

## Instalación y ejecución

### 1. Clonar el repositorio

```bash
git clone https://github.com/Victorstalin64/BiblioESFOT.git
cd BiblioEsfot
```

### 2. Configurar el Backend

Ingresar a la carpeta del backend:

```bash
cd backend
```

Instalar las dependencias:

```bash
npm install
```

Crear el archivo `.env` tomando como referencia `.env.example` y configurar las variables de entorno necesarias para la conexión a MongoDB y la autenticación.

Ejecutar el servidor:

```bash
npm run dev
```

### 3. Configurar el Frontend

Abrir otra terminal y dirigirse a la carpeta del frontend:

```bash
cd frontend
```

Instalar las dependencias:

```bash
npm install
```

Ejecutar la aplicación:

```bash
npm run dev
```

La dirección local para acceder al frontend será mostrada en la terminal por Vite.

## Seguridad

El proyecto incorpora mecanismos de seguridad como:

- Autenticación mediante JWT.
- Protección de rutas para restringir el acceso a determinadas funcionalidades.
- Uso de variables de entorno para proteger información sensible.
- Archivos `.env` excluidos del repositorio mediante `.gitignore`.

## Metodología de desarrollo

El proyecto se desarrolla siguiendo la metodología ágil **Scrum**, organizando el trabajo en sprints y dividiendo las funcionalidades en tareas para facilitar su implementación y seguimiento.

## Repositorio

**GitHub:** https://github.com/Victorstalin64/BiblioESFOT

## Autores

- Victor Calapaqui
- Lizbeth Sanchez

**Institución:** Escuela de Formación de Tecnólogos (ESFOT)  
**Proyecto académico**
