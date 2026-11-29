# Vue Store — Tienda online SPA con Vue 3

> Tienda online pensada para móvil, hecha con **Vue 3**, **Pinia** y **Vue Router**: catálogo de productos, carrito, compra contra una API REST, autenticación e historial de pedidos.

**[English version](README.md)**

<p align="center">
  <img src="docs/screenshots/demo.gif" alt="Recorrido por la app: catálogo, producto, carrito, compra y perfil" width="320">
</p>

## Capturas

| Catálogo | Producto | Carrito | Pedido | Perfil |
|---|---|---|---|---|
| <img src="docs/screenshots/home.png" width="160"> | <img src="docs/screenshots/product.png" width="160"> | <img src="docs/screenshots/cart.png" width="160"> | <img src="docs/screenshots/purchase.png" width="160"> | <img src="docs/screenshots/profile.png" width="160"> |

## Funcionalidades

- **Catálogo paginado** con "Mostrar más" y valoraciones con estrellas.
- **Ficha de producto** con estado del stock y productos relacionados de la misma categoría.
- **Carrito** con control de cantidades, totales y persistencia al recargar la página.
- **Compra** que valida el stock contra el servidor antes de tramitar el pedido.
- **Autenticación** con rutas protegidas y vuelta a la página solicitada tras iniciar sesión.
- **Gestión de sesión caducada**: si la API rechaza el token (401), la app cierra la sesión y pide volver a entrar.
- **Historial de pedidos** y detalle de cada pedido.
- Estados de carga, vacío y error en todas las pantallas con datos.

## Tecnologías

- **Vue 3** (Composition API, `<script setup>`)
- **Pinia** para el estado global (sesión y carrito)
- **Vue Router** con guardas de navegación
- **Vite** para desarrollo y compilación
- **Fetch API** contra un backend REST
- **CSS** propio (sin frameworks de UI) e iconos de Font Awesome

## Arquitectura

```
src/
├── components/   # UI reutilizable: ProductCard, StarRating, CartItem, CartSummary, NavBar...
├── views/        # Una por ruta; combinan componentes y conectan los datos
├── composables/  # Lógica de cada página (carga, errores, coordinación): useCartPage, useProducts...
├── services/     # La única capa que habla con la API (sesión, productos, carrito, compras)
├── stores/       # Stores de Pinia: sesión y carrito
├── router/       # Rutas y guarda de autenticación
└── helpers/      # Funciones puras pequeñas (fechas, estrellas)
```

Los datos van en una sola dirección: los **servicios** piden los datos → los **composables** los preparan para cada página → las **vistas** se los pasan a los **componentes** mediante props → los componentes avisan hacia arriba con eventos.

## Decisiones técnicas

- **Separación clara de responsabilidades.** Los componentes solo pintan y emiten eventos; los composables tienen la lógica de cada página; los servicios son el único código que llama a la API; los stores guardan solo el estado compartido.
- **Validación en el servidor, no adivinada en el cliente.** El stock se comprueba con el endpoint del carrito, que devuelve solo los productos del carrito, en lugar de descargar el catálogo entero.
- **Store del carrito mínimo.** Guarda los productos y sus operaciones; la persistencia en `localStorage` es un único `watch`, así que ninguna acción del carrito sabe nada del almacenamiento.
- **Configuración de la API centralizada.** La URL base está en `.env` (`VITE_API_URL`), así que la app puede apuntar a cualquier entorno sin tocar código.
- **Gestión del 401 desacoplada.** Los servicios avisan de la sesión caducada mediante una función registrada, sin importar el router ni los stores, lo que evita dependencias circulares.
- **Detalles de accesibilidad.** Los botones y enlaces que solo tienen icono llevan `aria-label`.

## Puesta en marcha

La app consume una API REST (la API de la tienda de la asignatura, proporcionada por el equipo docente de la UOC y **no incluida** en este repositorio). Con la API en marcha:

```bash
npm install
cp .env.example .env   # después, ajusta VITE_API_URL a la dirección de tu API
npm run dev
```

Por defecto espera la API en `http://localhost:3000`.

## Contexto

Proyecto final de **Programació web avançada**, Grado en Multimedia, Universitat Oberta de Catalunya (UOC), 2026.

Después de la evaluación, refactoricé el proyecto siguiendo el feedback del profesor: componentización completa, todas las llamadas a la API en la capa de servicios, eliminación de la validación de stock en el cliente dentro del store del carrito y limpieza de código defensivo. El [historial de commits](../../commits) documenta cada paso. La entrega original se hizo sin herramientas de IA, como exigía el enunciado; el refactor posterior se hizo con un asistente de IA como compañero de programación para revisión de código y orientación.

## Licencia

El código fuente de este repositorio se publica bajo la [licencia MIT](LICENSE).
La API del backend y los datos e imágenes de productos que aparecen en las capturas pertenecen a sus respectivos propietarios y no están cubiertos por esta licencia.

## Autora

**Esther Lecina** — Desarrolladora frontend y diseñadora

[Portfolio](https://estherlecina.es) · [LinkedIn](https://www.linkedin.com/in/esther-lecina-56a50999) · [GitHub](https://github.com/elecinas)
