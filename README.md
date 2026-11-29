# Vue Store — E-commerce SPA with Vue 3

> A mobile-first online store built with **Vue 3**, **Pinia** and **Vue Router**: product catalogue, cart, checkout against a REST API, authentication and order history.

**[Versión en castellano](README.es.md)**

<p align="center">
  <img src="docs/screenshots/demo.gif" alt="App walkthrough: catalogue, product, cart, checkout and profile" width="320">
</p>

## Screenshots

| Catalogue | Product | Cart | Order | Profile |
|---|---|---|---|---|
| <img src="docs/screenshots/home.png" width="160"> | <img src="docs/screenshots/product.png" width="160"> | <img src="docs/screenshots/cart.png" width="160"> | <img src="docs/screenshots/purchase.png" width="160"> | <img src="docs/screenshots/profile.png" width="160"> |

## Features

- **Paginated catalogue** with "load more" and star ratings.
- **Product detail** with stock status and related products from the same category.
- **Cart** with quantity controls, totals and persistence across page reloads.
- **Checkout** that validates stock against the server before purchasing.
- **Authentication** with protected routes and redirect back to the requested page after login.
- **Session expiry handling**: if the API rejects the token (401), the app logs out and asks the user to sign in again.
- **Order history** and order detail pages.
- Loading, empty and error states on every data-driven screen.

## Tech stack

- **Vue 3** (Composition API, `<script setup>`)
- **Pinia** for global state (auth and cart)
- **Vue Router** with navigation guards
- **Vite** for development and builds
- **Fetch API** against a REST backend
- Hand-written **CSS** (no UI framework), Font Awesome icons

## Architecture

```
src/
├── components/   # Reusable UI: ProductCard, StarRating, CartItem, CartSummary, NavBar...
├── views/        # One per route; they compose components and wire up data
├── composables/  # Page logic (loading, errors, orchestration): useCartPage, useProducts...
├── services/     # The only layer that talks to the API (auth, products, cart, purchases)
├── stores/       # Pinia stores: auth session and cart
├── router/       # Routes and auth guard
└── helpers/      # Small pure functions (dates, stars)
```

Data flows in one direction: **services** fetch data → **composables** prepare it for a page → **views** pass it to **components** through props → components emit events back up.

## Technical decisions

- **Clear separation of responsibilities.** Components only render and emit events; composables hold page logic; services are the only code that calls the API; stores keep only shared state.
- **Server-side validation, not client-side guesswork.** Stock is checked with the cart endpoint, which returns only the products in the cart, instead of downloading the whole catalogue.
- **Minimal cart store.** It holds items and their operations; persistence to `localStorage` is a single `watch`, so none of the cart actions know about storage.
- **Centralised API configuration.** The base URL lives in `.env` (`VITE_API_URL`), so the app can point to any environment without code changes.
- **Decoupled 401 handling.** Services report an expired session through a registered handler instead of importing the router or stores, which avoids circular dependencies.
- **Accessibility details.** Icon-only buttons and links have `aria-label`s.

## Getting started

The app consumes a REST API (the course's store API, provided by the UOC teaching team and **not included** in this repository). With the API running:

```bash
npm install
cp .env.example .env   # then set VITE_API_URL to your API address
npm run dev
```

By default it expects the API at `http://localhost:3000`.

## Context

Final project of **Advanced Web Programming** (*Programació web avançada*), Bachelor's Degree in Multimedia, Universitat Oberta de Catalunya (UOC), 2026.

After grading, I refactored the project following the instructor's feedback: full componentisation, moving every API call into the service layer, removing client-side stock validation from the cart store, and cleaning up defensive code. The [commit history](../../commits) documents each step. The original coursework was completed without AI tools, as the assignment required; the later refactor was done with an AI assistant as a pair-programming partner for code review and guidance.

## License

The source code in this repository is released under the [MIT License](LICENSE).
The backend API and the product data and images shown in the screenshots belong to their respective owners and are not covered by this license.

## Author

**Esther Lecina** — Frontend developer & designer

[Portfolio](https://estherlecina.es) · [LinkedIn](https://www.linkedin.com/in/esther-lecina-56a50999) · [GitHub](https://github.com/elecinas)
