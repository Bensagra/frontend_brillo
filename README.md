# Brilla ✨

Plataforma web responsive para descubrir joyerías cerca tuyo, explorar productos y conectar con cada local por WhatsApp, llamada o cómo llegar.

**Stack:** React + Vite + TypeScript + Tailwind CSS · Express + Prisma + Supabase (PostgreSQL + Storage).

```
joyeriasYA/
├── src/                # Frontend (Vite + React)
├── backend/            # API REST (Express + Prisma)
└── README.md
```

---

## 🚀 Primera puesta en marcha

### 1) Backend

```bash
cd backend
npm install
npm run prisma:migrate -- --name init   # crea las tablas en Supabase
npm run db:seed                          # carga las 6 joyerías, 12 productos y 4 reseñas
npm run dev                              # http://localhost:4000
```

Verificá que `backend/.env` tenga (ya viene completo desde el setup inicial):

```env
DATABASE_URL="postgresql://postgres:****@db.awjdrttvzjoyxrajwmua.supabase.co:5432/postgres"
DIRECT_URL="postgresql://postgres:****@db.awjdrttvzjoyxrajwmua.supabase.co:5432/postgres"
SUPABASE_URL="https://awjdrttvzjoyxrajwmua.supabase.co"
SUPABASE_SERVICE_ROLE_KEY="..."
SUPABASE_STORAGE_BUCKET="images"
PORT=4000
CORS_ORIGIN="http://localhost:5173"
```

### 2) Frontend

En otra terminal, desde la raíz:

```bash
npm install
npm run dev          # http://localhost:5173
```

`/.env` define `VITE_API_URL=http://localhost:4000/api`.

---

## 🗄 Base de datos

Schema en `backend/prisma/schema.prisma`. Modelos:

- **Jewelry** — locales con dirección, horarios, especialidades, lat/lon.
- **Product** — vinculado a una joyería, con galería, precio opcional y categoría enum.
- **Review** — reseñas vinculadas a una joyería (al crear, recalcula rating y reviewsCount).

Enums: `Availability { disponible, pausado, vendido }`, `CategoryId { anillos, alianzas, cadenas, pulseras, relojes, reparaciones }`.

### Comandos Prisma útiles

```bash
npm run prisma:generate     # regenerar cliente tras tocar el schema
npm run prisma:migrate      # crear nueva migración
npm run prisma:deploy       # aplicar migraciones en producción
npm run prisma:studio       # GUI para inspeccionar la DB
npm run db:reset            # ⚠ borra y vuelve a correr migrations + seed
```

---

## 🪣 Supabase Storage

- Bucket: **`images`** (público).
- El endpoint `POST /api/upload` recibe `multipart/form-data` (`file`, `folder?`) y devuelve `{ path, url }` con la URL pública servida por Supabase CDN.
- Estructura sugerida de carpetas:
  - `jewelries/<jewelry-id>/...` — foto del local
  - `products/<jewelry-id>/...` — imágenes de productos
- En el frontend, el dashboard (`/dashboard`) ya usa `UploadAPI.image()` al crear productos y al editar la foto del local.

> Asegurate de que el bucket `images` esté marcado como **Public** en Supabase (Storage → bucket → Settings).

---

## 🔌 Endpoints REST

Base URL: `http://localhost:4000/api`

| Método | Ruta                              | Descripción                                |
| ------ | --------------------------------- | ------------------------------------------ |
| GET    | `/jewelries?q=&category=`         | Listar joyerías                            |
| GET    | `/jewelries/:id`                  | Detalle + productos + reseñas              |
| POST   | `/jewelries`                      | Crear joyería                              |
| PUT    | `/jewelries/:id`                  | Editar joyería                             |
| DELETE | `/jewelries/:id`                  | Eliminar joyería                           |
| GET    | `/products?q=&category=&jewelryId=&featured=` | Listar productos              |
| GET    | `/products/:id`                   | Detalle con joyería embebida               |
| GET    | `/products/:id/similar`           | Hasta 4 productos de la misma categoría    |
| POST   | `/products`                       | Crear producto                             |
| PUT    | `/products/:id`                   | Editar producto                            |
| DELETE | `/products/:id`                   | Eliminar producto                          |
| GET    | `/reviews?jewelryId=`             | Listar reseñas                             |
| POST   | `/reviews`                        | Crear reseña (recalcula rating)            |
| DELETE | `/reviews/:id`                    | Eliminar reseña                            |
| GET    | `/categories`                     | Categorías estáticas                       |
| POST   | `/upload`                         | Subir imagen al bucket (multipart)         |
| DELETE | `/upload?path=`                   | Borrar imagen del bucket                   |
| GET    | `/health`                         | Healthcheck                                |

---

## 🎨 Sistema de diseño

| Token       | Hex       | Uso                            |
| ----------- | --------- | ------------------------------ |
| `carbon`    | `#111111` | Texto principal, botones       |
| `gold`      | `#C9A227` | Acentos, badges destacados     |
| `cream`     | `#FAF7F0` | Fondo principal                |
| `text-gray` | `#4A4A4A` | Texto secundario               |
| `light-gray`| `#EAEAEA` | Bordes, fondos suaves          |
| `open-green`| `#2E7D32` | Estado abierto, WhatsApp       |
| `closed-red`| `#C62828` | Estado cerrado, eliminar       |

Tipografía: **Playfair Display** (titulares) + **Manrope** (textos).
Iconografía: **Material Symbols Outlined**.

---

## 🧭 Rutas del frontend

| Ruta                | Pantalla              |
| ------------------- | --------------------- |
| `/`                 | Home / Explorador     |
| `/mapa`             | Mapa de joyerías      |
| `/joyerias/:id`     | Perfil de joyería     |
| `/productos/:id`    | Detalle de producto   |
| `/favoritos`        | Favoritos (estado local) |
| `/dashboard`        | Panel para joyerías (CRUD + upload) |

---

## 🔐 Seguridad

- Las credenciales sensibles viven en `backend/.env` (incluido en `.gitignore`).
- El frontend **no** maneja la Service Role Key — toda la subida pasa por el backend.
- El dueño del dashboard está hardcodeado a `aurum-boutique` para el MVP. El próximo paso natural es agregar auth real (Supabase Auth o Clerk) y derivar el `ownerId` del token.
- **Rotá DB password y Service Role Key en Supabase** si las compartiste por chat.

---

## 🛠 Troubleshooting

- **`Can't reach database server`**: chequeá que el password de Supabase esté correcto en `backend/.env` y que tu IP esté permitida (Supabase → Settings → Database → Network).
- **`Bucket not found`**: creá el bucket `images` en Supabase → Storage y marcalo como público.
- **Imágenes no aparecen en el frontend**: verificá que el bucket sea público (sino las URLs `getPublicUrl` devuelven 403).
- **CORS error**: actualizá `CORS_ORIGIN` en `backend/.env` si el frontend corre en otro origen.

---

## 🚧 Próximos pasos sugeridos

- Auth real (Supabase Auth) y `ownerId` derivado del token.
- Persistir favoritos por usuario (no solo en memoria).
- Endpoint `/inquiries` para mover las consultas del mock al backend.
- Optimizar imágenes en el upload (resize/compress antes de subir).
- Reemplazar `MapMock` por Mapbox/MapLibre con geolocalización real.
