# Aiden Cafe

A SaaS platform that allows multiple cafes/restaurants to create and manage their menus, and share a public link for customers to browse.

## Tech Stack

- **Frontend**: React
- **Backend**: Express.js with Node.js
- **Database**: MySQL with Sequelize ORM
- **Caching**: Redis
- **Authentication**: JWT

## Features

### Included in MVP:
- Tenant onboarding (cafe setup)
- Menu management (Category → Section → Item)
- Public menu browsing (no login required)
- Multi-tenant isolation
- High-performance menu delivery with caching

### Excluded (Phase 2):
- Orders
- Payments
- Loyalty programs
- Staff roles
- Analytics

## Setup Instructions

### Prerequisites
- Node.js (v14 or higher)
- MySQL
- Redis

### Installation

1. Clone the repository
2. Install dependencies:
   ```bash
   npm run install-all
   ```

3. Create a `.env` file in the backend directory based on the example:
   ```bash
   cd backend
   cp .env.example .env
   ```
   Edit the `.env` file with your database and Redis configuration.

4. Initialize the database:
   ```bash
   node init-db.js
   ```

5. Start the development servers:
   ```bash
   npm run dev
   ```
   This will start both the backend (port 5000) and frontend (port 3000) servers concurrently.

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register a new tenant
- `POST /api/auth/login` - Login tenant

### Tenant Management (Protected)
- `POST /api/tenants` - Create a new tenant
- `GET /api/tenants/:slug` - Get tenant by slug (public)

### Menu Management (Protected)
- `POST /api/categories` - Create a new category
- `GET /api/categories/tenant/:tenantId` - Get categories for a tenant
- `PUT /api/categories/:id` - Update a category
- `DELETE /api/categories/:id` - Delete a category

- `POST /api/sections` - Create a new section
- `GET /api/sections/category/:categoryId` - Get sections for a category
- `PUT /api/sections/:id` - Update a section
- `DELETE /api/sections/:id` - Delete a section

- `POST /api/menu-items` - Create a new menu item
- `GET /api/menu-items/category/:categoryId` - Get menu items for a category
- `PUT /api/menu-items/:id` - Update a menu item
- `DELETE /api/menu-items/:id` - Delete a menu item

### Public Endpoints
- `GET /public/menu/:slug` - Get public menu by tenant slug

## Database Schema

### Tenants
- id (UUID)
- name (String)
- slug (String, unique)
- is_active (Boolean)
- created_at, updated_at

### Categories
- id (UUID)
- tenant_id (UUID, foreign key)
- name (String)
- display_order (Integer)
- is_active (Boolean)
- created_at, updated_at

### Sections
- id (UUID)
- tenant_id (UUID, foreign key)
- category_id (UUID, foreign key)
- name (String)
- display_order (Integer)
- is_active (Boolean)
- created_at, updated_at

### Menu Items
- id (UUID)
- tenant_id (UUID, foreign key)
- category_id (UUID, foreign key)
- section_id (UUID, foreign key, nullable)
- name (String)
- description (Text)
- price (Decimal)
- image_url (String, nullable)
- is_available (Boolean)
- display_order (Integer)
- created_at, updated_at

## Performance Features

- Redis caching for public menus (1-hour TTL)
- Optimized database queries with eager loading
- Proper indexing on foreign keys and frequently queried fields
- Read-heavy optimization as specified in requirements

## Security

- JWT-based authentication
- Tenant isolation in all database queries
- Input validation and sanitization
- Protected routes requiring authentication
- Environment variable configuration for sensitive data

## Demo Credentials

For testing purposes, you can use:
- Email: demo@test.com
- Password: password

Or register a new tenant through the registration page.

## Screenshots

*(Add screenshots here when available)*

## Future Enhancements

- Order management system
- Payment integration
- User roles and permissions
- Analytics dashboard
- Menu item tags and filters
- Multi-language support
- Mobile applications

## License

MIT