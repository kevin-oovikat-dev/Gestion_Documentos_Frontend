# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some Oxlint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Oxc](https://oxc.rs)
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/)

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the Oxlint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and Oxlint's TypeScript related rules in your project.

## Ejecucion local

Requisitos: Node.js y el backend ejecutandose en `http://localhost:8080`.

```bash
npm install
npm run dev
```

Abre `http://localhost:5173`. Las peticiones `/api` se redirigen automaticamente
al backend local mediante Vite.

Para usar otra URL de API, crea `.env.local` con:

```env
VITE_API_URL=http://localhost:8080/api
```

## Validacion

```bash
npm run lint
npm run build
```
