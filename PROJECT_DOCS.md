# Aiden Cafe — Project Documentation

> Single source of truth for requirements, architecture, and implementation status.
> Intended for both humans and LLMs working on this codebase.

---

## 1. Overview

A multi-tenant SaaS platform that allows cafes and restaurants to create, manage, and publicly share their digital menus. Each tenant gets a unique public URL (`/menu/:slug`) for customers to browse.

**Tech Stack:** React 19 + Material UI · Express 5 + express-validator + compression · Sequelize + MySQL · Redis · JWT

---

## 2. User Roles (RBAC)

| Role | Capabilities |
|------|-------------|
| **OWNER** | Full access — manage menu, categories, sections, items, tenant settings, staff |
| **ADMIN** | Manage menu content (categories, sections, items) |
| **STAFF** | Read-only dashboard access |
| **Guest** | Browse public menu via `/menu/:slug` (no auth) |

---

## 3. Data Model

```
Tenant (1) ──→ (N) User
Tenant (1) ──→ (N) Category
Category (1) ──→ (N) Section (optional)
Category (1) ──→ (N) MenuItem
Section (1) ──→ (N) MenuItem
Tenant (1) ──→ (N) Supplier
Tenant (1) ──→ (N) InventoryItem
Supplier (1) ──→ (N) InventoryItem
InventoryItem (1) ──→ (N) StockAdjustment
Tenant (1) ──→ (N) Order
Order (1) ──→ (N) OrderItem
MenuItem (1) ──→ (N) OrderItem
Tenant (1) ──→ (N) Tag
MenuItem (N) ←──→ (N) Tag  (via MenuItemTag)
```

### Tables & Indexes

| Table | Key Fields | Performance (Indexes) |
|-------|------------|-----------------------|
| `tenants` | id, name, slug (unique) | slug (UNIQUE) |
| `users` | id, tenant_id (FK), email (unique) | email (UNIQUE), tenant_id |
| `categories` | id, tenant_id (FK), name | tenant_id |
| `sections` | id, tenant_id (FK), category_id (FK) | tenant_id, category_id |
| `menu_items` | id, tenant_id (FK), category_id (FK), section_id (FK) | tenant_id, category_id, section_id |
| `suppliers` | id, tenant_id (FK), name | tenant_id |
| `inventory_items` | id, tenant_id (FK), supplier_id (FK) | tenant_id, supplier_id |
| `stock_adjustments` | id, tenant_id (FK), item_id (FK) | tenant_id, inventory_item_id |
| `orders` | id, tenant_id (FK), status, payment_status | tenant_id, status, createdAt |
| `order_items` | id, order_id (FK), menu_item_id (FK) | order_id |
| `tags` | id, tenant_id (FK), name, color | tenant_id |
| `menu_item_tags` | id, menu_item_id (FK), tag_id (FK) | — |

---

## 4. API Reference

### Authentication (Public)
| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/auth/register` | Register tenant + owner user |
| POST | `/api/auth/login` | Login, returns JWT + user + tenant |

### Categories (Authenticated)
| Method | Endpoint | Role Required | Description |
|--------|----------|---------------|-------------|
| GET | `/api/categories` | Any | List tenant's categories |
| POST | `/api/categories` | OWNER, ADMIN | Create category |
| PUT | `/api/categories/:id` | OWNER, ADMIN | Update category |
| DELETE | `/api/categories/:id` | OWNER, ADMIN | Soft-delete category |

### Sections (Authenticated)
| Method | Endpoint | Role Required | Description |
|--------|----------|---------------|-------------|
| GET | `/api/sections/category/:id` | Any | List sections by category |
| POST | `/api/sections` | OWNER, ADMIN | Create section |
| PUT | `/api/sections/:id` | OWNER, ADMIN | Update section |
| DELETE | `/api/sections/:id` | OWNER, ADMIN | Soft-delete section |

### Menu Items (Authenticated)
| Method | Endpoint | Role Required | Description |
|--------|----------|---------------|-------------|
| GET | `/api/menu-items/category/:id` | Any | List items by category |
| POST | `/api/menu-items` | OWNER, ADMIN | Create item |
| PUT | `/api/menu-items/:id` | OWNER, ADMIN | Update item |
| DELETE | `/api/menu-items/:id` | OWNER, ADMIN | Soft-delete item |

### Inventory & Suppliers (Authenticated)
| Method | Endpoint | Role Required | Description |
|--------|----------|---------------|-------------|
| GET | `/api/suppliers`, `/api/inventory-items` | Any | List suppliers / inventory items |
| POST/PUT/DEL | `/api/suppliers(/:id)` | OWNER, ADMIN | Manage suppliers |
| POST/PUT/DEL | `/api/inventory-items(/:id)` | OWNER, ADMIN | Manage inventory items |
| POST | `/api/inventory-items/:id/adjust` | OWNER, ADMIN, STAFF | Adjust stock level (+/-) |

### Orders (Authenticated)
| Method | Endpoint | Role Required | Description |
|--------|----------|---------------|-------------|
| GET | `/api/orders` | Any | List tenant's live orders |
| PUT | `/api/orders/:id/status` | OWNER, ADMIN, STAFF | Update order status |
| PUT | `/api/orders/:id/payment` | OWNER, ADMIN, STAFF | Toggle payment status |

### Public Menu (No Auth)
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/public/menu/:slug` | Full menu for customers (Redis cached) |
| POST | `/public/menu/:slug/orders` | Create a new order |

### Tags (Authenticated)
| Method | Endpoint | Role Required | Description |
|--------|----------|---------------|-------------|
| GET | `/api/tags` | Any | List tenant's tags |
| POST | `/api/tags` | OWNER, ADMIN | Create tag |
| PUT | `/api/tags/:id` | OWNER, ADMIN | Update tag |
| DELETE | `/api/tags/:id` | OWNER, ADMIN | Delete tag |

### Analytics (Authenticated)
| Method | Endpoint | Role Required | Description |
|--------|----------|---------------|-------------|
| GET | `/api/analytics` | Any | Get dashboard analytics |

### Image Upload (Authenticated)
| Method | Endpoint | Role Required | Description |
|--------|----------|---------------|-------------|
| POST | `/api/upload/image` | OWNER, ADMIN | Upload menu item image |

---

## 5. Architecture

```
┌─────────────┐     ┌──────────────┐     ┌─────────┐     ┌───────┐
│  React SPA  │────→│  Express API │────→│  MySQL  │     │ Redis │
│  (MUI + JWT)│     │  (JWT Auth)  │────→│         │     │ Cache │
└─────────────┘     └──────────────┘     └─────────┘     └───────┘
```

- **Frontend:** React 19 with Material UI, React Router, Axios with interceptors
- **Backend:** Express 5 with JWT middleware and role-based authorization
- **Database:** MySQL via Sequelize ORM with UUID primary keys
- **Cache:** Redis for public menu (1h TTL), **active invalidation** on menu mutations, zero-impact fallback
- **Performance:** Optimized public menu query (2 queries total, no N+1 patterns)
- **Security:** Input validation via `express-validator`, JWT role-based auth, tenant isolation
- **Auth Flow:** Register → Tenant + Owner created → JWT issued → stored in localStorage

---

## 6. Frontend Architecture

```
src/
├── components/
│   ├── auth/          # Login, Register
│   ├── common/        # LoadingSpinner, EmptyState, FormDialog, ConfirmDialog, StatsCard, StatusChip
│   ├── layout/        # MainLayout (Sidebar + AppBar)
│   ├── public/        # PublicMenu (sticky tabs, scroll-spy, mobile-first)
│   └── tenant/        # TenantDashboard, QRPanel
├── context/           # AuthContext, ThemeContext
├── pages/             # CategoriesPage, MenuItemsPage (inline add/edit), SettingsPage
└── utils/             # api.js (Axios instance)
```

---

## 7. Design Principles

- **Tenant isolation**: All CRUD operations derive `tenant_id` from JWT, never from request body
- **Soft deletes**: Categories/sections use `is_active`, items use `is_available`
- **Sections are optional**: Menu items can belong directly to a category
- **Read-heavy optimization**: Cached public menu with active invalidation
- **Security-first**: Strict input validation and JWT-derived tenant IDs
- **Performance-first**: Gzip compression, optimized queries (no N+1), indexed DB relationships, mobile scroll tuning
- **Speed-first UX**: Inline item add/edit/duplicate — no modals; sticky nav tabs on public menu
- **Guided Onboarding**: Auto-slug generation, dynamic dashboard steps, guided category/item creation

---

## 8. Environment Variables

```env
PORT=5000
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=
DB_NAME=menu_saas
DB_SOCKET=/path/to/mysql.sock
JWT_SECRET=your_secret
REDIS_HOST=localhost
REDIS_PORT=6379
```

---

## 9. Getting Started

```bash
# Backend
cd backend && npm install
node init-db.js          # Initialize DB with demo data
nodemon server.js        # Start API server

# Frontend
cd frontend && npm install
npm start                # Start React dev server
```

**Demo Credentials:** `demo@test.com` / `password`

---

## 10. Implementation Status

| Feature | Status |
|---------|--------|
| Tenant onboarding | ✅ Complete |
| User authentication (JWT) | ✅ Complete |
| RBAC (Owner/Admin/Staff) | ✅ Complete |
| Category CRUD | ✅ Complete |
| Section CRUD | ✅ Complete |
| Menu Item CRUD | ✅ Complete |
| Public menu with Redis cache | ✅ Complete |
| Material UI frontend | ✅ Complete |
| Light/Dark theme toggle | ✅ Complete |
| Sidebar navigation | ✅ Complete |
| Component-based architecture | ✅ Complete |
| Tenant isolation enforcement | ✅ Complete |
| Inventory Management (Advanced) | ✅ Complete |
| **API Stabilization (Cache, Validation, Indexes)** | ✅ Complete |
| **Public Menu UX (Sticky tabs, mobile-first)** | ✅ Complete |
| **Menu Creation Speed (Inline add/edit/duplicate)** | ✅ Complete |
| **QR Code (Download, Copy, Print)** | ✅ Complete |
| **Pre-Launch UX (Guided Onboarding, Branding, View Tracking)** | ✅ Complete |
| Orders (Live Board & Manual Payments) | ✅ Complete |
| Tags system | ✅ Complete |
| Analytics dashboard | ✅ Complete |
| Image upload for menu items | ✅ Complete |
