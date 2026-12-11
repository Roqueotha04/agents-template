# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` before writing any code. Heed deprecation notices.
> `middleware` ahora es `proxy.ts` (runtime Node). `cookies()`, `params` y `searchParams` son async. `PageProps<"/ruta">` lo genera el build.

# Estudio Ve — Sistema de gestión

Panel interno de Estudio Ve (emprendimiento de Mar del Plata) para dejar las planillas de Excel: un admin inicia sesión, carga productos y clientes, arma pedidos (minoristas, mayoristas, distribución) y sigue su estado con trazabilidad completa. Incluye un agente de ventas con IA (Claude Sonnet 5.5) que atiende por WhatsApp, responde con preguntas frecuentes, revisa stock y levanta pedidos con link de confirmación; un inbox tipo Chatwoot permite seguir y tomar las conversaciones. Hoy los mensajes llegan desde un simulador en el panel; el webhook real de WhatsApp es la próxima etapa. El catálogo y las preguntas frecuentes del seed (cafés fríos) son datos de ejemplo.

> **Precedencia ante conflicto:** las skills (`.claude/skills/`) mandan primero, luego `CLAUDE.md`, y por último este `AGENTS.md`. Las reglas de *landing* de `landing-generator` y las *standing defaults* de landings de `frontend-design` **no aplican** a este proyecto: no es una landing. `frontend-design`, `impeccable` y `design-taste-frontend` sirven como checklist de calidad de UI.

## Regla #0 — Clean code, sin excepciones
- Nombres descriptivos en todo (variables, funciones, componentes, archivos).
- Componentes y módulos pequeños, de una sola responsabilidad.
- Sin comentarios en el código; el código se explica solo.
- Si una solución rápida ensucia el código, no se usa: se busca la versión limpia.

## Stack
Next.js 16 (App Router, Server Components + Server Actions) + React 19 + Tailwind CSS 4 + TypeScript + Zod 4 + Drizzle ORM + Neon Postgres (`@neondatabase/serverless`, driver HTTP) + `jose` (sesión JWT en cookie) + `@anthropic-ai/sdk` (agente) + `motion` (animaciones, `motion/react`) + `lucide-react` (íconos).
- Versiones congeladas: nunca downgradear Next/React/Tailwind/TS. Verificar peer deps antes de agregar librerías.
- Gestor de paquetes: **pnpm**. No introducir lockfiles de `npm`/`yarn`.
- Tailwind 4: tema en `app/globals.css` (`:root` + `@theme inline`). No hay `tailwind.config.ts`.
- **No** es export estático: hay servidor, base de datos y sesión. No volver a poner `output: 'export'`.
- Alias `@/*` → raíz del proyecto.

## Arquitectura
```
app/
  login/                 login (pública); al entrar redirige directo a Gestión (/)
  (gestion)/             espacio Gestión; layout.tsx llama requireAdmin() y monta AppShell workspace="gestion"
    page.tsx             resumen
    pedidos/ · pedidos/nuevo/ · pedidos/[id]/ · pedidos/[id]/editar/
    tareas/              tareas manuales + pendientes que detecta el sistema
    clientes/ · clientes/nuevo/ · clientes/[id]/ · clientes/[id]/editar/
    productos/ · productos/nuevo/ · productos/[id]/
    agente/ · agente/faq/ estado del bot y preguntas frecuentes (configuración)
  (atencion)/            espacio Atención; mismo shell con workspace="atencion"
    chats/ · chats/[id]/ inbox de conversaciones (tomar, devolver al bot, responder)
    simulador/           simulador de WhatsApp
  (gestion|atencion)/template.tsx  transición de entrada de página (PageTransition)
  checkout/[token]/      pública: el cliente confirma su pedido (excepción en proxy.ts)
  api/mcp/[token]/       servidor MCP para el conector de claude.ai (lo autoriza el token)
actions/                 Server Actions ("use server"): auth, orders, customers, products,
                         conversations, simulator, faq, tasks, checkout (pública, la autoriza el token)
lib/
  brand.ts               nombre, logo y prefijo de código de pedido (fuente única de la marca)
  db/                    schema.ts (Drizzle) · client.ts (getDb lazy) · errors.ts
  auth/                  password (scrypt) · session-token (jose) · session (cookies) · dal (requireAdmin)
  orders/                status (máquina de estados) · labels · pricing · order-schema (Zod)
                         order-queries · order-mutations · order-filters · actor
  customers/ · products/ mismo patrón: *-schema, *-queries, *-mutations
                         customer-identity (DNI/teléfono para el bot) · products/stock
  tasks/                 task-schema · task-queries · task-mutations · task-due · operational-tasks
  faq/                   schema · queries · mutations · faq-search (full-text 'spanish', el RAG del bot)
  conversations/         queries · mutations (receiveCustomerMessage = entrada única por canal) · agent-inputs
  checkout/              links (token 48 h) · state · queries · confirm-checkout
  agent/                 cliente Anthropic · system prompt · tools (una por archivo) · runAgentTurn
  catalog-tools/         tools de productos y stock definidas una vez (CATALOG_TOOLS); las usan el MCP y el asistente
  mcp/                   servidor MCP: access-tokens (token → Actor assistant) · adapta CATALOG_TOOLS a MCP
  assistant/             asistente de gestión del panel (Claude Opus 5.5 + Tool Runner sobre CATALOG_TOOLS)
components/
  ui/ layout/ orders/ customers/ products/ dashboard/ auth/ chats/ simulator/ faq/ agent/ checkout/ tasks/
  layout/navigation-items.ts  WORKSPACES: secciones e ítems de cada espacio (fuente única de la navegación)
  motion/                wrappers cliente mínimos de motion (MotionProvider, PageTransition, EnterPresence…)
scripts/                 seed.ts · remove-admin.ts · data/ (seed-catalog, seed-faq)
proxy.ts                 redirección optimista a /login sin sesión (y de /login a / con sesión)
```
- Las rutas **solo componen**: leen datos con `*-queries` y renderizan componentes.
- Las **reglas de negocio viven en `lib/`**, nunca en actions ni componentes. Las Server Actions solo: verifican sesión → validan con Zod → llaman a `lib/*-mutations` → `revalidatePath`/`redirect`.
- Toda mutación de pedidos recibe un `Actor` (`admin` | `chatbot` | `system`) y deja un evento en `order_events`. El futuro endpoint del chatbot debe reutilizar `lib/orders/order-mutations.ts` tal cual, con `actor.type = "chatbot"`.
- Server Components por defecto; `"use client"` solo para formularios con estado (`useActionState`) o navegación activa (`usePathname`).
- Los módulos de queries importan `server-only`. `lib/db/client.ts`, `lib/auth/password.ts` y las mutaciones no, porque los usan los scripts de `tsx`.

## Dominio
- **Pedido**: `type` (retail | wholesale | distribution), `channel` (admin_panel | whatsapp | instagram | web | phone), `status`.
- **Estados** (`lib/orders/status.ts`): pending → confirmed → preparing → in_transit → delivered; cancelled desde pending/confirmed/preparing. Los productos solo se modifican en pending/confirmed (`canEditItems`). Esa es la condición que va a usar el chatbot.
- **Precios**: en centavos (`*_cents`, enteros). Precio por unidad minorista y mayorista; mayorista y distribución usan el mayorista. El servidor siempre recalcula precios desde la base; nunca confía en el cliente.
- **Productos**: `slug` único (editable; si se deja vacío se arma con el nombre), es la clave que usa el bot. El stock inicial se carga al crear; después solo se mueve con Reponer/Descontar (`adjustProductStock`, un `UPDATE stock = stock ± n` atómico, el check `>= 0` impide quedar en negativo).
- **Tareas**: tabla `tasks` (título, `dueOn` opcional, `completedAt`). La página `/tareas` suma los pendientes operativos (`lib/tasks/operational-tasks.ts`): pedidos por confirmar/preparar/despachar, stock bajo y chats que esperan a una persona.
- **Ítems**: guardan `productName` y `unitPriceCents` como snapshot del momento del pedido.
- **Clientes**: teléfono normalizado `+549…`, Instagram sin `@` en minúscula y DNI solo dígitos, los tres únicos: son las claves con las que el chatbot identifica al cliente.
- Cambio de estado: un solo `UPDATE … WHERE status = actual` + `INSERT` del evento en un CTE (atómico, sin carreras). Crear/editar ítems usa `db.batch` (transacción HTTP de Neon).

## Agente de IA
- Modelo `claude-sonnet-5-5` vía Messages API + Tool Runner, effort `low`, fallback de rechazos del lado del servidor. La key es `CLAUDE_API_KEY` (no `ANTHROPIC_API_KEY`).
- Las tools llaman a `lib/` (nunca SQL propio de reglas de negocio) y actúan con `actor = { type: "chatbot" }`, canal `whatsapp`.
- `conversations.agentTranscript` guarda el historial exacto de Anthropic y **solo se le agrega al final**: nunca editar ni borrar entradas (Sonnet 5.5 valida el historial). `conversation_messages` es la vista para el inbox.
- Un turno: `receiveCustomerMessage` → `after(() => runAgentTurn(id))`. Lock por conversación (`agentBusyUntil`); si la conversación está tomada (`mode = human`) el bot no responde.
- Flujo de compra: stock → DNI (cliente existente usa su segmento; nuevo: mayorista desde `WHOLESALE_MIN_UNITS`) → pedido `pending` + link `/checkout/[token]` → al confirmar pasa a `confirmed`.
- Webhook real (próxima etapa): `app/api/whatsapp/webhook/route.ts` solo debe llamar a `receiveCustomerMessage` + `runAgentTurn` y enviar la respuesta por la API de Meta.

## Asistente de gestión (burbuja del panel)
- `AssistantLauncher` montado en el layout de Gestión vía `AppShell floatingAction`. La Server Action `askAssistant` recibe el transcript de Anthropic que guarda el cliente (solo se le agrega al final) y actúa con `actor = { type: "assistant", name: admin.name }`.
- Una tool nueva de catálogo se agrega solo en `lib/catalog-tools/` y queda disponible en el MCP y en el asistente.

## Conector MCP (claude.ai)
- `/api/mcp/[token]`, sin sesión: cada persona tiene su token en `MCP_ACCESS_TOKENS` (`nombre:token,…`, ≥32 caracteres). Token inválido → 404.
- Actúa con `actor = { type: "assistant", name }`. Usa `CATALOG_TOOLS` (productos y stock, sin borrar).

## Stock
- `products.stockUnits` con check `>= 0`. Todo ajuste manual (panel o MCP) deja un registro en `stock_adjustments` con actor y motivo. Se descuenta al pasar `pending → confirmed` y se devuelve al cancelar desde `confirmed`/`preparing`, dentro del mismo CTE del cambio de estado. Editar ítems de un pedido confirmado reajusta el stock en el mismo `db.batch`.

## Base de datos
- Variables en `.env.local` (ver `.env.example`): `DATABASE_URL`, `SESSION_SECRET` (≥32 chars), `ADMIN_EMAIL`, `ADMIN_PASSWORD`, `ADMIN_NAME`, `CLAUDE_API_KEY`, `APP_BASE_URL` (para armar el link de checkout), `MCP_ACCESS_TOKENS`.
- `pnpm db:push` aplica el esquema · `pnpm db:seed` crea/actualiza el admin, el catálogo base y las preguntas frecuentes · `pnpm db:remove-admin <email>` borra un admin.

## Ejecución — alcance estricto
- La **única** verificación permitida es `pnpm build`.
- **Prohibido sin pedido explícito**: `pnpm dev`, abrir navegador, screenshots, o correr scripts contra la base.

## Diseño
- Estética de panel de trabajo, minimalista, con la identidad de Estudio Ve (navy `#0B1220`, crema, naranja `#F47121`): fondo `canvas` crema, superficies blancas (`surface-card`: radio 16 px, borde `line`, sombra `shadow-card`), jerarquía por peso y tamaño, no por color.
- Dos espacios: **Gestión** (resumen, pedidos, clientes, productos, configuración del agente) y **Atención** (inbox + simulador). Se cambia con `WorkspaceSwitcher` arriba del sidebar (y en el header mobile). Un ítem nuevo de navegación se agrega solo en `WORKSPACES`.
- Mobile-first y responsive sin excepción. En mobile la navegación es una barra inferior con íconos; en desktop, sidebar claro con secciones.
- Listas de datos (pedidos, clientes): filas apiladas legibles en mobile, no carrusel (es una herramienta de trabajo, no una landing).
- Tokens (`app/globals.css`): `canvas` · `paper` · `muted` (hover/insets) · `ink` / `ink-soft` / `ink-faint` (texto, de más a menos) · `brand` / `brand-deep` (naranja; `brand-deep` para texto) · `line` / `line-strong` · radios `rounded-card` y `rounded-control` · sombras `shadow-control`, `shadow-card`, `shadow-raised` (hover), `shadow-overlay`.
- Color del logo como acento, no como relleno: `brand` (naranja) = ítem activo, badges y paso actual del pedido; `sky` = links y foco; `sun`/`leaf` = estados. Botón principal: tinta sólida.
- Fuentes: DM Sans en todo (títulos semibold con `tracking-tight`), cifras con `tabular-nums`; DM Mono (`font-mono`) solo para códigos de pedido y horarios.
- Movimiento con `motion`, sobrio (150–300 ms, ease-out, sin rebotes) y siempre con `MotionConfig reducedMotion="user"`: indicador activo del sidebar (`layoutId`), entrada de página, burbujas nuevas del chat, tarjetas del selector. No animar por animar.
- Avisos con `Notice` (tonos info/warning/danger/success); chips de filtro con `filterChipClasses`.
- Copy en español argentino (voseo), verbos concretos en botones ("Crear pedido", "Despachar").
