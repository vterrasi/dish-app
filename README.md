# Dish App

Front-end en **React + Vite** para gestionar una carta de platos, desarrollado durante el curso **Full Stack** como práctica de consumo de una API REST propia (back-end Java/Spring Boot del mismo curso).

## Qué hace

- Carga la lista de platos desde la API (`GET /apicurso/dishes`) al montar la aplicación y la muestra con nombre, precio e imagen.
- Componentes separados por responsabilidad: `DishApp` (estado y carga de datos), `DishMain`, `DishMenu` (formulario de alta/edición y lista), `DishMenuItem` (tarjeta de plato) y `DishDm` (estadísticas: total, precio medio y plato más caro).
- Capa de servicios (`src/services/dishService.js`) con las operaciones CRUD contra la API: listar, crear, actualizar y borrar platos.
- Imágenes de platos en `public/` y estilos propios en CSS.

## Stack

- React 19 + Vite 8, JavaScript (JSX), CSS.
- Oxlint para lint (`npm run lint`).

## Cómo ejecutarlo

Requisitos: Node.js y el back-end del curso en marcha (la URL de la API está en `src/config/api.js` y apunta por defecto a `http://localhost:8080/apicurso`; cámbiala si tu back-end escucha en otra dirección).

```bash
npm install
npm run dev
```

Otros comandos: `npm run build` (compilar a `dist/`), `npm run preview` (previsualizar la compilación).

## Contexto

Proyecto formativo del curso Full Stack. Sin el back-end en marcha, la aplicación arranca pero la lista de platos queda vacía.
