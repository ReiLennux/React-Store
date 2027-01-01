# 🛒 React-Store — Panel de tienda y administración en React

<div align="center">

[![React](https://img.shields.io/badge/React-19-61DAFB?style=for-the-badge&logo=react&logoColor=black)](https://react.dev)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.8-3178C6?style=for-the-badge&logo=typescript&logoColor=white)](https://www.typescriptlang.org)
[![Vite](https://img.shields.io/badge/Vite-6-646CFF?style=for-the-badge&logo=vite&logoColor=white)](https://vite.dev)
[![React Router](https://img.shields.io/badge/React_Router-7-CA4245?style=for-the-badge&logo=reactrouter&logoColor=white)](https://reactrouter.com)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white)](https://tailwindcss.com)
[![TanStack Query](https://img.shields.io/badge/TanStack_Query-5-FF4154?style=for-the-badge&logo=reactquery&logoColor=white)](https://tanstack.com/query)

**Aplicación frontend por features para administrar productos, cupones, usuarios y carrito contra microservicios independientes.**

</div>

---

## 📖 Descripción

React-Store es un panel de administración y tienda construido con React y TypeScript. Cada dominio vive en su propia carpeta dentro de `src/features` con API, hooks, servicios, tipos y componentes. La autenticación y la sesión se basan en cookies, el rol se extrae del JWT y las rutas se protegen por sesión y por rol (`ADMINISTRADOR`, `VENTAS`).

Consume cuatro microservicios configurables por separado: autenticación/usuarios, productos, cupones y carrito.

---

## ✨ Características destacadas

- **Autenticación**: inicio de sesión y registro contra el microservicio de usuarios.
- **Sesión en cookies**: guarda `token`, `userId`, `userName`, `userEmail` y `userPhoneNumber`.
- **Roles desde JWT**: decodifica el claim de rol con `jwt-decode` y soporta rol único o lista de roles.
- **Rutas protegidas**: `ProtectedRoute` exige sesión y, según la ruta, uno o varios roles.
- **Productos**: listado, paginado (`/All`), detalle, creación y edición con imagen mediante `FormData`.
- **Cupones**: listado, detalle, consulta por código, alta, edición y eliminación.
- **Carrito**: consulta por usuario, creación/actualización, eliminación de ítems y aplicación/retiro de cupones.
- **Usuarios**: listado y asignación de roles desde el módulo de usuarios.
- **UI reutilizable**: componentes Radix UI/shadcn, sidebar, alertas, tablas, calendario y estados de carga.

---

## 🏗️ Arquitectura del proyecto

```text
src/
├── App.tsx                     # Definición de rutas y protecciones
├── main.tsx                    # Punto de entrada y providers
├── assets/                     # Logotipo e imágenes
├── components/ui/              # Componentes shadcn/Radix reutilizables
├── constants/                  # Nombres de cookies
├── contexts/                   # AlertContext
├── features/                   # Módulos por dominio
│   ├── auth/
│   │   ├── api/                # loginApi, registerApi
│   │   ├── components/         # AuthPage, LoginForm, RegisterForm
│   │   ├── hooks/              # useLogin, useRegister
│   │   ├── services/           # Persistencia de sesión
│   │   └── types/
│   ├── cart/                   # API, hooks, componentes y tipos del carrito
│   ├── coupons/                # CRUD de cupones
│   ├── home/                   # Página de inicio
│   ├── products/               # CRUD de productos y carga de imágenes
│   └── users/                  # Listado y registro/asignación de usuarios
├── hooks/                      # use-mobile, useUserRole
├── lib/                        # Utilidad cn
├── routes/                     # 404 y unauthorized
├── shared/
│   ├── components/             # ProtectedRoute, ProtectedComponent, Alert, sidebar
│   ├── layouts/                # MainLayout
│   └── utils/                  # cookies, mapper, tokenDecoder
├── types/                      # Respuesta genérica de API
└── index.css                   # Tailwind y estilos globales
```

Cada feature sigue el mismo patrón:

- `api/`: funciones `fetch` contra el microservicio correspondiente.
- `services/`: lógica de sesión y transformación de respuestas.
- `hooks/`: estado de carga, error y acciones.
- `types/`: contratos TypeScript.
- `components/`: formularios, tablas, vistas y acciones.

El rol y la sesión se leen con `src/shared/utils/tokenDecoder.ts` y `src/shared/utils/cookies.ts`.

---

## 🗺️ Rutas

| Ruta | Acceso | Componente | Descripción |
| --- | --- | --- | --- |
| `/auth` | Pública | `AuthPage` | Login y registro |
| `/home` | Autenticado | `HomePage` | Inicio |
| `/user/*` | Autenticado | `UserHome` | Listado de usuarios |
| `/user/register` | `ADMINISTRADOR` | `UsersForm` | Crear usuario |
| `/product/*` | Autenticado | `ProductHome` | Listado de productos |
| `/product/form` | `ADMINISTRADOR` | `ProductCreate` | Crear producto |
| `/product/form/:id` | `ADMINISTRADOR` | `ProductEdit` | Editar producto |
| `/coupon/*` | `ADMINISTRADOR`, `VENTAS` | `CouponsPage` | Listado de cupones |
| `/coupon/form` | `ADMINISTRADOR`, `VENTAS` | `CouponCreate` | Crear cupón |
| `/coupon/form/:id` | `ADMINISTRADOR` | `CouponEdit` | Editar cupón |
| `/cart/*` | Autenticado | `CartPage` | Carrito |
| `/unauthorized` | Pública | `UnauthorizedPage` | Acceso denegado |
| `/` | — | — | Redirige a `/home` |
| `*` | — | — | Redirige a `/home` |

Las rutas de negocio cuelgan de `/` y están envueltas en `ProtectedRoute` + `MainLayout`. `ProtectedRoute` decodifica el token en cada montaje y redirige a `/unauthorized` si el rol no coincide.

---

## ⚙️ Configuración y ejecución local

### 1. Requisitos previos

- Node.js 20 o superior.
- npm.
- Microservicios de autenticación, productos, cupones y carrito accesibles desde el navegador (CORS habilitado).

### 2. Instalar dependencias

```bash
npm install
```

### 3. Variables de entorno

Crea un `.env` en la raíz (ignorado por Git) con las URL base:

```env
VITE_AUTH_MS_URL=http://localhost:5001
VITE_PRODUCT_MS_URL=http://localhost:5003
VITE_COUPON_MS_URL=http://localhost:5002
VITE_CART_MS_URL=http://localhost:5004
```

| Variable | Archivos que la leen | Microservicio |
| --- | --- | --- |
| `VITE_AUTH_MS_URL` | `features/auth/api/auth.api.ts`, `features/users/api/users.api.ts` | Auth y usuarios |
| `VITE_PRODUCT_MS_URL` | `features/products/api/products.api.ts` | Productos |
| `VITE_COUPON_MS_URL` | `features/coupons/api/coupons.api.ts` | Cupones |
| `VITE_CART_MS_URL` | `features/cart/api/cart.api.ts` | Carrito |

> [!WARNING]
> `deleteCart` en `src/features/cart/api/cart.api.ts` usa una URL fija `http://localhost:7878` en lugar de `VITE_CART_MS_URL`. Ajústala si tu backend usa otro puerto o dominio.

### 4. Ejecutar en desarrollo

```bash
npm run dev
```

La aplicación queda en `http://localhost:5173`.

### Scripts disponibles

| Script | Comando | Descripción |
| --- | --- | --- |
| `dev` | `vite` | Servidor de desarrollo |
| `build` | `tsc -b && vite build` | Comprobación de tipos y build de producción en `dist/` |
| `lint` | `eslint .` | Análisis estático |
| `preview` | `vite preview` | Sirve la build localmente |

---

## 🔌 Contrato de API

Las respuestas exitosas siguen el envoltorio:

```ts
export interface Response<T> {
  isSuccess: boolean;
  result: T;
  message?: string;
}
```

Las peticiones autenticadas envían `Authorization: Bearer <token>`.

| Módulo | Endpoints usados |
| --- | --- |
| Auth | `POST /login`, `POST /register` |
| Usuarios | `POST /assignRole` |
| Productos | `GET /`, `GET /All?page=&recordsPerPage=`, `GET /{id}`, `POST /` (FormData), `PUT /{id}` (FormData), `DELETE /{id}` |
| Cupones | `GET /`, `GET /{id}`, `GET /by-code/{code}`, `POST /`, `PATCH /{id}`, `DELETE /{id}` |
| Carrito | `GET /{userId}`, `POST /`, `DELETE /api/shopping-cart/{cartDetailId}` (URL fija), `POST /apply-coupon`, `POST /remove-coupon/` |

El login devuelve `token` y `user`; el registro envía `name`, `password`, `email` y `phoneNumber`. Los productos se envían como `FormData` con `name`, `price`, `description`, `categoryName`, `stock` e `image` opcional.

---

## 🛠️ Tecnologías principales

- React 19 y TypeScript 5.8.
- Vite 6.
- React Router 7.
- TanStack Query 5 y TanStack Table 8.
- Zustand 5.
- Tailwind CSS 4, Radix UI y shadcn/ui.
- Zod, React Hook Form, `js-cookie`, `jwt-decode`, `date-fns`.
- ESLint 9.

---

## 🚀 Despliegue

No hay workflows de CI/CD en el repositorio. Para publicar, ejecuta `npm run build` y sirve el contenido de `dist/` como sitio estático con fallback a `index.html` para las rutas del cliente. Define las cuatro variables `VITE_*` en el entorno de compilación.

---

## 📌 Alcance y limitaciones

- No hay pruebas automatizadas configuradas.
- Parte del módulo de carrito usa `http://localhost:7878` en lugar de la variable de entorno.
- `App.tsx` incluye un comentario pendiente para rutas públicas (`TODO: PUBLIC ROUTES`).
- `axios` está en las dependencias, pero las llamadas visibles usan `fetch`.
- El README anterior describía carpetas futuras; esta versión refleja la estructura real del código.
- El repositorio no declara licencia.
