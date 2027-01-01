# React-Store

Panel de administración y tienda en React con arquitectura por features. Consume microservicios independientes de autenticación, productos, cupones y carrito, y organiza cada dominio en capas de API, hooks, servicios, tipos y componentes.

## Funcionalidades

- Autenticación con inicio de sesión y registro contra un microservicio de usuarios.
- Sesión basada en cookies (`token`, `userId`, `userName`, `userEmail`, `userPhoneNumber`) y decodificación del rol con `jwt-decode`.
- Rutas protegidas por sesión y por rol (`ADMINISTRADOR`, `VENTAS`).
- CRUD de productos con carga de imágenes mediante `FormData`.
- Listado paginado de productos (`/All?page=...&recordsPerPage=...`).
- CRUD de cupones y consulta por código.
- Carrito de compras por usuario, aplicación y retiro de cupones y eliminación de ítems.
- Gestión de usuarios y asignación de roles.
- Componentes de interfaz basados en Radix UI/shadcn, notificaciones y estados de carga.

## Tecnologías

- React 19 y TypeScript 5.8.
- Vite 7.
- React Router 7.
- TanStack Query y TanStack Table.
- Zustand para estado global.
- Tailwind CSS 4 y Radix UI/shadcn.
- Axios, Zod, React Hook Form y `js-cookie`.
- ESLint.

## Requisitos

- Node.js 20 o superior.
- npm.
- Los microservicios de autenticación, productos, cupones y carrito accesibles desde el navegador.

## Configuración

Crea un archivo `.env` en la raíz (está ignorado por Git) con las URL base de cada microservicio:

```env
VITE_AUTH_MS_URL=http://localhost:5001
VITE_PRODUCT_MS_URL=http://localhost:5003
VITE_COUPON_MS_URL=http://localhost:5002
VITE_CART_MS_URL=http://localhost:5004
```

Las variables se leen en:

- `src/features/auth/api/auth.api.ts` y `src/features/users/api/users.api.ts`: `VITE_AUTH_MS_URL`.
- `src/features/products/api/products.api.ts`: `VITE_PRODUCT_MS_URL`.
- `src/features/coupons/api/coupons.api.ts`: `VITE_COUPON_MS_URL`.
- `src/features/cart/api/cart.api.ts`: `VITE_CART_MS_URL`.

Nota: algunas funciones de `src/features/cart/api/cart.api.ts` usan una URL fija `http://localhost:7878` para actualizar o aplicar cupones. Revísala si tu backend usa otro puerto o dominio.

## Instalación y desarrollo

```bash
npm install
npm run dev
```

La aplicación queda disponible en `http://localhost:5173`.

## Scripts

- `npm run dev`: servidor de desarrollo con Vite.
- `npm run build`: comprueba tipos con `tsc -b` y genera `dist/`.
- `npm run lint`: ejecuta ESLint.
- `npm run preview`: sirve el build de producción localmente.

## Rutas

| Ruta | Acceso | Descripción |
| --- | --- | --- |
| `/auth` | Pública | Login y registro |
| `/home` | Autenticado | Inicio |
| `/user/*` | Autenticado | Listado de usuarios |
| `/user/register` | `ADMINISTRADOR` | Crear usuario |
| `/product/*` | Autenticado | Listado de productos |
| `/product/form` | `ADMINISTRADOR` | Crear producto |
| `/product/form/:id` | `ADMINISTRADOR` | Editar producto |
| `/coupon/*` | `ADMINISTRADOR`, `VENTAS` | Listado de cupones |
| `/coupon/form` | `ADMINISTRADOR`, `VENTAS` | Crear cupón |
| `/coupon/form/:id` | `ADMINISTRADOR` | Editar cupón |
| `/cart/*` | Autenticado | Carrito |
| `/unauthorized` | Pública | Acceso denegado |

Cualquier otra ruta redirige a `/home`.

## Estructura

```text
src/
├── assets/                 # Imágenes y recursos
├── components/ui/          # Componentes shadcn/Radix reutilizables
├── constants/              # Nombres de cookies
├── contexts/               # AlertContext
├── features/               # Módulos por dominio
│   ├── auth/               # api, components, hooks, services, types
│   ├── cart/
│   ├── coupons/
│   ├── home/
│   ├── products/
│   └── users/
├── hooks/                  # use-mobile, useUserRole
├── lib/                    # Utilidades (cn)
├── routes/                 # Páginas 404 y unauthorized
├── shared/
│   ├── components/         # ProtectedRoute, sidebar, Alert
│   ├── layouts/            # MainLayout
│   └── utils/              # cookies, mapper, tokenDecoder
├── types/                  # Respuesta genérica de API
├── App.tsx                 # Definición de rutas
└── main.tsx                # Punto de entrada
```

Cada feature sigue el mismo patrón:

- `api/`: funciones `fetch` contra el microservicio correspondiente.
- `services/`: lógica de sesión y transformación de respuestas.
- `hooks/`: estado de carga, error y acciones para los componentes.
- `types/`: contratos TypeScript.
- `components/`: formularios, tablas, vistas y acciones.

## Contrato de API

Las respuestas exitosas siguen el envoltorio:

```ts
interface Response<T> {
  isSuccess: boolean;
  result: T;
  message?: string;
}
```

Las peticiones autenticadas envían `Authorization: Bearer <token>`. El login devuelve `token` y `user`; el registro envía `name`, `password`, `email` y `phoneNumber`.

## Alcance y limitaciones

- No hay pruebas automatizadas configuradas.
- La URL `http://localhost:7878` está fija en parte del módulo de carrito.
- El README anterior describía carpetas futuras; esta versión refleja únicamente la estructura y features presentes en el código.
- El repositorio no declara licencia.
