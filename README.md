# 🎬 Marquesina CRM

CRM de **email marketing para cadenas de cine**. Gestiona empresas (cadenas), venues (cines), suscriptores, segmentos, plantillas y campañas, con un editor de email por bloques.

Construido con **Next.js 14 (App Router) · TypeScript · Prisma · Tailwind CSS**. Base de datos **SQLite** por defecto (cero configuración); cambiable a PostgreSQL para producción.

Diseño minimalista en blanco/negro/gris inspirado en interfaces tipo ChatGPT.

---

## 🚀 Puesta en marcha

Requisitos: **Node.js 18+**.

```bash
# 1. Instala dependencias
npm install

# 2. Crea el archivo de entorno
cp .env.example .env

# 3. Genera el cliente, crea la base de datos y cárgala con datos de ejemplo
npm run setup

# 4. Arranca el servidor de desarrollo
npm run dev
```

Abre **http://localhost:3000**.

---

## 📜 Scripts

| Script              | Descripción                                                  |
| ------------------- | ------------------------------------------------------------ |
| `npm run dev`       | Servidor de desarrollo                                       |
| `npm run build`     | Compila para producción (`prisma generate` + `next build`)   |
| `npm run start`     | Sirve la build de producción                                 |
| `npm run setup`     | `prisma generate` + `db push` + `seed` (primera vez)         |
| `npm run db:seed`   | Recarga los datos de ejemplo                                 |
| `npm run db:reset`  | Borra y recrea la base de datos con datos de ejemplo         |
| `npm run db:studio` | Abre Prisma Studio (explorador visual de la base de datos)   |

---

## 🗂️ Estructura

```
marquesina-crm/
├── prisma/
│   ├── schema.prisma     # Modelo de datos (9 entidades, multi-tenant)
│   └── seed.ts           # Datos de ejemplo (cadenas de cine)
├── lib/
│   ├── prisma.ts         # Cliente Prisma (singleton)
│   └── format.ts         # Formateadores y mapeos de estado (es-ES)
├── components/
│   ├── Sidebar.tsx       # Navegación lateral
│   └── ui.tsx            # Componentes de UI reutilizables
└── app/
    ├── (app)/            # Shell con sidebar
    │   ├── page.tsx              # Dashboard
    │   ├── companies/            # Empresas (listado + detalle)
    │   ├── venues/               # Venues (listado + detalle)
    │   ├── subscribers/          # Usuarios (listado + detalle, filtro por segmento)
    │   ├── campaigns/            # Campañas (listado, detalle, nueva)
    │   └── templates/            # Plantillas
    ├── actions.ts        # Server Actions (crear/eliminar campaña)
    └── login/            # Pantalla de acceso
```

## 🧩 Modelo de datos

`Company` (tenant) → `User`, `Venue`, `Subscriber`, `Segment`, `Template`, `Campaign`.
`Subscriber` ↔ `Segment` mediante `SubscriberSegment` (N:N). `Campaign` → `EmailDelivery` (métricas por destinatario). Todas las tablas de negocio llevan `companyId` para aislamiento multi-tenant.

## 🐘 Cambiar a PostgreSQL

1. En `prisma/schema.prisma`, cambia `provider = "sqlite"` por `provider = "postgresql"`.
2. Pon tu cadena de conexión en `.env` (`DATABASE_URL`).
3. Ejecuta `npm run setup`.

## 🔌 Próximos pasos sugeridos

- Autenticación real (Auth.js / Clerk) y sesión multi-tenant.
- Envío de email real con Resend / Amazon SES + webhooks de aperturas/clics.
- Editor de bloques completo persistido en `Template.blocks` / `Campaign.blocks`.
- Cola de envíos (BullMQ) para campañas masivas.

---

_Datos de ejemplo y marcas usados únicamente con fines de demostración._
