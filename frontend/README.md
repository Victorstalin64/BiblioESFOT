# BiblioESFOT frontend

## Ejecutar en desarrollo

1. Instala las dependencias con `npm install`.
2. Inicia el backend en `http://localhost:3000`.
3. Opcionalmente, crea `.env` tomando `.env.example` como referencia y configura `VITE_BACKEND_URL`. Si no se define, el frontend usa `http://localhost:3000/api`.
4. Ejecuta `npm run dev` y abre la dirección que muestra Vite (por defecto `http://localhost:5173`).

## Validar y compilar

- `npm run lint`
- `npm run build`

---

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Oxc](https://oxc.rs)
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/)

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.
