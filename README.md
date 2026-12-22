# 🌾 Farm Marketplace

> [!IMPORTANT]
> **Build this project with OpenAI Codex running IFM K2 Horizon.** The storefront and admin redesign in this repo were made by
> Codex CLI with the `IFM/K2-Horizon-375B-A23B` model through the IFM LLM gateway. Codex needs a little setup to work
> reliably with K2 Horizon: follow [Use Codex with IFM K2 Horizon](#-use-codex-with-ifm-k2-horizon) below.

## 🤖 Use Codex with IFM K2 Horizon

Codex can use the IFM gateway as a model provider. To edit files reliably with K2 Horizon it needs **a model catalog
entry for the model**. Codex has no built-in metadata for K2 Horizon, so without one it falls back to defaults: it
leaves out its `apply_patch` tool and warns "Model metadata … not found". Because the model still tries to call
`apply_patch`, the call comes back as raw `<ifm|tool_calls>` text and the task stops.
[`tools/codex-k2/make_catalog.py`](tools/codex-k2/make_catalog.py) adds the entry: Codex's real `apply_patch` tool, a
256K context window and low/medium/high reasoning.

### 1. Prerequisites

- **Codex CLI**: `npm install -g @openai/codex`. (The ChatGPT desktop app also ships one at
  `/Applications/ChatGPT.app/Contents/Resources/codex`.)
- **Python 3** (the macOS system `/usr/bin/python3` is fine).
- **An IFM API key** (`IFM-v1_...`) from the IFM platform console. Keep it out of source code and git.

### 2. Generate the model catalog

```bash
python3 tools/codex-k2/make_catalog.py
```

This writes `~/.codex/ifm-model-catalog.json`, built from your installed Codex version, and prints its full path.

### 3. Configure Codex

Back up `~/.codex/config.toml`, then add these lines. Use the absolute catalog path that step 2 printed, and put your
API key in `experimental_bearer_token`:

```toml
model_provider = "ifm"
model = "IFM/K2-Horizon-375B-A23B"
model_context_window = 262144            # K2 allows 524288; smaller sessions keep tool calls reliable
model_auto_compact_token_limit = 150000  # summarise the session before it gets long
model_reasoning_effort = "high"          # IFM accepts low, medium or high only
model_catalog_json = "/Users/<you>/.codex/ifm-model-catalog.json"

[model_providers.ifm]
name = "IFM"
base_url = "https://api.ifm.ai/v1"
experimental_bearer_token = "IFM-v1_your_key_here"   # read directly by the CLI and the desktop app
wire_api = "responses"

# Optional: keep your OpenAI setup available with `codex -p openai`
[profiles.openai]
model_provider = "openai"
model = "gpt-5.5"
```

Then keep the file private, since it now holds your key:

```bash
chmod 600 ~/.codex/config.toml
```

**Why the key goes in the config file:** the Codex desktop app is opened from the Dock or Finder, so it never sees
variables from `~/.zshrc`. With `experimental_bearer_token` in `config.toml`, both the CLI and the desktop app read
the key directly every time they start, with nothing else to set up. Restart the desktop app once (Cmd+Q, then open it)
after editing the config. Never commit `config.toml` or paste it anywhere: it contains your key.

<details>
<summary>Alternative: keep the key out of the config (CLI only)</summary>

Replace `experimental_bearer_token = "…"` with `env_key = "IFM_API_KEY"`, and add
`export IFM_API_KEY="$(cat /path/to/your/ifm-credentials-file)"` to `~/.zshrc`. This works for `codex` in a terminal.
The desktop app won't see the variable unless you also run `launchctl setenv IFM_API_KEY "$IFM_API_KEY"` after each login.

</details>

### 4. Test it

```bash
mkdir -p /tmp/codex-k2-test && cd /tmp/codex-k2-test && printf 'title: old\n' > notes.txt
codex exec --skip-git-repo-check -s workspace-write "Change old to new in notes.txt" </dev/null
cat notes.txt   # → title: new
```

The output header should show `provider: ifm`, with no "Model metadata not found" warning and no `<ifm|tool_calls>`
text. `</dev/null` matters: `codex exec` waits for stdin when it isn't run from a terminal.

### Working well with K2 Horizon

These come from building this repo and [prakasa1904/ai-hrapp](https://github.com/prakasa1904/ai-hrapp) with Codex on
K2. The full analysis, with numbers from Codex's session logs, is in its
[`prompts/CONTEXT.md`](https://github.com/prakasa1904/ai-hrapp/blob/main/prompts/CONTEXT.md).

- **Keep sessions under about 150K tokens.** Tool calls get unreliable in long sessions (one run broke at ~210K).
  Auto-compact at 150K handles this: in our runs it shrank the context from ~147K to ~15K.
- **Give small, focused prompts** (one phase per run) and run `npm run build` or the tests between them. When a run
  ends early, start a short follow-up prompt that names the exact errors.
- **List the real tools at the top of a prompt**, for example: "Use only `exec_command`, `apply_patch` and
  `update_plan`. There is no `plan_mode` tool." The model sometimes invents tool names (`plan_mode`, `exec_patch`),
  and such a call ends the run.
- **Name the library versions and APIs.** K2's knowledge lags new releases (it wrote TanStack Form v0 code against
  v1). Ask it to read the installed type definitions under `node_modules`.
- **Check the UI yourself.** Codex can't see the page, so layout bugs only show up in a browser.
- **Commits and pushes need full access.** In the `workspace-write` sandbox `.git` is read-only, so run
  `codex exec -s danger-full-access …` yourself for git work.
- **Expect lots of input tokens.** Codex resends the whole conversation on every request (99% cached), so a 250-step
  session sends ~20M input tokens. Check your plan's daily quota.

### Undo

Restore your `config.toml` backup (or remove the lines above, including the key) and delete
`~/.codex/ifm-model-catalog.json`.

---

## What the product is

Farm Marketplace connects **farmers/sellers** who grow produce with **buyers** who want it — all in one seasonal marketplace:

- **Sellers** list their harvests in clearly defined **categories** (Vegetables, Fruits, Grains, Dairy, Livestock, Organic, Supplies) and can flag items for **wholesale** so resellers can buy in bulk.
- **Buyers** discover fresh items, filter by category or search by name, subscribe for weekly savings, and order wholesale by the kilogram.
- Prices are in **Indonesian Rupiah ("Rp X")** per kilogram (`/kg`).

---

## Tech stack

| Layer | Technology |
|---|---|
| Frontend | React 18, Vite 5, TypeScript, Tailwind CSS v4, shadcn/ui primitives (Radix) |
| Server State / Routing | TanStack Query v5, TanStack Router v1 (file-based routes) |
| Backend | Go + Fiber, GORM + SQLite3, Zap, go-playground validator, golang-jwt/v5, bcrypt |
| Database | SQLite (`farmer_marketplace.db`), seeded demo catalog |

---

## Architecture

The app is a full-stack product with a React SPA frontend and a Go backend:

```
┌─────────────┐   Vite proxy :5173    ┌──────────────┐   sqlite3    ┌──────────────────────┐
│  Browser    │ ───────── /api/* ───▶ │  Go Fiber    │ ───────────▶ │ farmer_marketplace.db │
│ (Vite dev)  │                       │  API :5001   │              │     (SQLite3)        │
└─────────────┘                       └──────────────┘              └──────────────────────┘
```

- **Frontend** (`src/`) — presentation modules (`modules/`), shared atoms/molecules, TanStack Query hooks, and API/client layers. Vite proxies `/api/*` to the Go backend on `:5001`.
- **Backend** (`server/`) — clean-architecture Go service in `internal/`. Feature-first layout (`internal/features/{user,shop,product,admin}`) with domain / usecase / repository / delivery-http layers, plus `internal/app` wiring, `internal/config`, and `internal/platform` infrastructure.
- **DB** — `farmer_marketplace.db` at the repo root. GORM `AutoMigrate` applies the schema; on start the backend runs legacy fixes (e.g. renames the `suplies` category) and seeds demo data when the users table is empty.

**Go migration status:** complete. The legacy `server/index.js` (Express) has been replaced by the Go service (`cmd/api`); `package.json` `start`/`seed` now run the Go entrypoints.

---

## Project structure

```text
src/                              Frontend (React + TS)
├── main.tsx
├── App.tsx
├── routeTree.gen.ts              Generated by the TanStack router plugin
├── domain/                       Product, ProductCategory types
├── application/                  TanStack Query hooks + productService
├── infrastructure/               /api fetch client, queryKeys, CSS tokens
├── modules/                      Feature page modules (home, category, product)
└── presentation/                 shadcn/ui primitives, atoms, molecules

server/                           Backend (Go)
├── cmd/api/main.go               Server entrypoint (Fiber :5001)
├── cmd/seed/main.go              Seed entrypoint
├── internal/app/                 Bootstrap, migrate, legacy fixes, seed
├── internal/config/              Env config (PORT, DB_PATH, JWT_SECRET, ...)
├── internal/features/            Feature-first: user, shop, product, admin
│   ├── domain/ usecase/ repository/ delivery/http
├── internal/platform/            logger (zap), validator, database (gorm)
├── internal/shared/              errors, jwt, middleware, response
└── go.mod                        Go module dependencies
```

---

## API contract

The Go backend serves the following routes under `/api` (proxied by Vite):

```text
POST /api/auth/register           Register a user          → {user, token}
POST /api/auth/login              Login with credentials   → {user, token}
GET  /api/auth/me                 Current user + shops     → {user, shops[]} (Bearer)

GET  /api/products                Public product catalog   → {count, products[]}
GET  /api/cart                    Cart                     → {items:[]}   (hardcoded empty; not implemented)

GET  /api/admin/users             List users               (Bearer, admin)
POST /api/admin/users             Create user
GET  /api/admin/users/:id         Get user
PATCH /api/admin/users/:id        Update user
DELETE /api/admin/users/:id       Soft-delete user
POST /api/admin/users/:id/restore Restore user

GET  /api/admin/stats             Counts (users, shops, products, deleted rows)

GET  /api/admin/shops             List shops (self-scoped for non-admin)
POST /api/admin/shops             Create shop (owner = actor)
GET  /api/admin/shops/:id
PATCH /api/admin/shops/:id        Update shop
DELETE /api/admin/shops/:id       Soft-delete shop
POST /api/admin/shops/:id/restore Restore shop
GET  /api/admin/shops/:id/products    Products in a shop
GET  /api/admin/shops/:id/members     Shop memberships
POST /api/admin/shops/:id/members     Add member
PATCH /api/admin/shops/:id/members/:userId
DELETE /api/admin/shops/:id/members/:userId

GET  /api/admin/products          Admin product list (owner-scoped)
POST /api/admin/products          Create product
PATCH /api/admin/products/:id     Update product
DELETE /api/admin/products/:id    Soft-delete product
POST /api/admin/products/:id/restore Restore product
GET  /api/admin/products/:id/shops      Product → shop links
POST /api/admin/products/:id/shops/:shopId  Link product to shop
DELETE /api/admin/products/:id/shops/:shopId Unlink product from shop
```

Contract notes:

- **Auth:** `/api/admin/*` routes require a Bearer JWT (`Authorization: Bearer <token>`); missing or invalid tokens are rejected with an error response (`{error}`; currently surfaced as HTTP 500 by the default Fiber handler).
- **Soft delete + restore:** catalog objects are soft-deleted via `deleted_at` and can be restored via the `/restore` routes.
- **Error envelope:** all errors return `{error: "message"}`.
- **Register / Login** return `{user, token}`; timestamps are epoch-millis integers.

---

## What users can do

### 1. Discover products
- **Home page** — featured seasonal produce headline, category cards, product grid, and subscription/wholesale offers; filter by category and search by product name in real time.
- **Category page** — click any category card or pill to browse every product in that category (e.g. only Vegetables).
- **Product detail page** — view full description, price, wholesale status, and add to cart. *(Planned)*

The full flow: **Home → Category / Search → Product Detail → Add to Cart → Checkout**.

### 2. Buy in a category
- **Login / register** with email and password (shipped via the Go backend), then browse and manage a cart. *(Cart / checkout not yet implemented — see below.)*
- Run a search and category pills to browse exactly the category you want. Wholesale items are flagged with a **"Wholesale"** badge.

### 3. Sell in a category
- Logged-in sellers create listings assigned to a category (Vegetables, Fruits, Grains, Dairy, Livestock, Organic, Supplies) and can mark items as wholesale.
- Sellers can also run a **shop** on the platform (create a shop, manage members, link products to the shop) via the admin console.

### 4. Admin console
- Platform admins manage **users** (list, create, update, soft-delete / restore), **shops** (list, create, update, delete / restore, members), **products** (full CRUD + soft-delete / restore, shop links), and view **stats** (counts of users, shops, products, deleted rows).

### 5. Subscribe & go wholesale
- **Weekly subscriptions** — 15% off a recurring box of seasonal produce.
- **Wholesale** — resellers buy in bulk with an extra 5% off on orders over 100 kg.

---

## Features

- **Browse Products**: Explore products by category (Vegetables, Fruits, Grains, Dairy, Livestock, Organic, Supplies)
- **Search**: Filter products by name in real-time
- **Category Filters**: Click category cards or pills to filter products
- **Add to Cart**: Add products to cart *(Planned)*
- **Subscriptions**: Weekly subscription packages with 15% off
- **Wholesale**: Bulk ordering for B2B buyers with 5% discount on 100kg+
- **Auth** (register / login / me) — shipped, powered by the Go backend
- **Admin console** (users, shops, products, stats) — shipped, powered by the Go backend

---

## Getting started

From the repo root:

```bash
# 1. Seed the database (once — a no-op when users already exist)
cd server && DB_PATH=../farmer_marketplace.db go run ./cmd/seed
cd ..

# 2. Start the backend (:5001)
cd server && DB_PATH=$PWD/farmer_marketplace.db go run ./cmd/api
cd ..

# 3. Start the frontend (:5173) in a second terminal
npm run dev
```

Open http://localhost:5173. The Vite dev server proxies `/api/*` to `localhost:5001`, so the app talks to the Go backend with no extra setup.

### Build (frontend)

```bash
npm run build
```

### Environment variables (Go backend, `server/internal/config/config.go`)

| Variable | Default | Purpose |
|---|---|---|
| `PORT` | `5001` | HTTP listen port |
| `DB_PATH` | `farmer_marketplace.db` | SQLite database path (relative to `server/`) |
| `JWT_SECRET` | `farm-marketplace-dev-secret` | Secret used to sign JWTs (dev fallback) |
| `JWT_EXPIRES_IN` | `7d` | JWT lifetime (`1h` / `24h` / `7d`) |
| `APP_ENV` | `development` | Logging environment (`development` / `production`) |

For a fresh DB, delete `farmer_marketplace.db` and re-run the seed.

---

## Intentional gaps (still planned)

- **Cart & checkout** — `/api/cart` currently returns `{items: []}`. Adding products to a cart, applying subscriptions / wholesale discounts, and paying are all not yet implemented.
- **Checkout** — review cart, apply discounts, and pay. *(Planned)*
- **Product detail "add to cart"** — the detail page renders, but cart interaction is stubbed while cart/checkout remain unimplemented.