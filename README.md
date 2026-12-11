# Estudio Ve — Sistema de gestión

Panel para gestionar pedidos minoristas, mayoristas y de distribución de Estudio Ve, con trazabilidad de cada cambio de estado.

## Puesta en marcha

1. En Vercel: **Storage → Create → Neon** y conectarla al proyecto. Eso crea `DATABASE_URL`.
2. Bajar las variables: `vercel env pull .env.local` (o copiar `.env.example` a `.env.local` y completarlo).
3. Agregar `SESSION_SECRET` (`openssl rand -base64 32`), `ADMIN_EMAIL`, `ADMIN_PASSWORD` y `ADMIN_NAME`, en `.env.local` y en Vercel.
4. Instalar y preparar la base:

```bash
pnpm install
pnpm db:push        # crea las tablas
pnpm db:seed        # crea el admin, el catálogo de ejemplo y las preguntas frecuentes
```

5. `pnpm dev` y entrar en `/login`.

## Qué incluye

- **Pedidos**: alta con cálculo de precio según el tipo, filtros por estado, tipo y búsqueda, recorrido de estados, edición de productos mientras está pendiente o confirmado, notas e historial completo.
- **Clientes**: minoristas, mayoristas y distribuidores, identificados por WhatsApp e Instagram.
- **Productos**: catálogo con precio minorista y mayorista por unidad y control de stock.
- **Atención**: agente de IA por WhatsApp con inbox para tomar las conversaciones.

Más detalle de arquitectura y reglas en [AGENTS.md](AGENTS.md).
