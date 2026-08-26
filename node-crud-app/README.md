# Standalone Node.js CRUD Application

A simple, standalone Node.js REST API built using Express. This application provides full CRUD operations for restaurant/product items, is fully tested with Jest and Supertest, and has ESLint and Prettier configurations.

---

## Folder Structure

```text
node-crud-app/
├── src/
│   ├── app.js               # Express application configuration & middleware
│   ├── server.js            # Entry point for binding server listener
│   ├── controllers/
│   │   └── itemController.js # Route handlers and input validations
│   ├── models/
│   │   └── itemModel.js      # In-memory data store logic
│   └── routes/
│       └── itemRoutes.js     # Express app routes definition
├── tests/
│   └── item.test.js         # Integration tests for API endpoints
├── eslint.config.js         # Flat ESLint rules configuration
├── .prettierrc              # Prettier format properties
├── .prettierignore          # Files ignored by prettier formatter
├── package.json             # NPM package scripts and dependencies
└── README.md                # General info and directions guide
```

---

## Prerequisites

- [Node.js](https://nodejs.org) (v18 or higher; tested on v24)
- [NPM](https://www.npmjs.com) (v9 or higher)

---

## Installation

Go to the `node-crud-app` directory and install the packages:

```bash
cd node-crud-app
npm install
```

---

## Scripts

Use the following commands inside `node-crud-app`:

### 🚀 Start Application
Starts the HTTP server listening on port `5000` (or `PORT` env variable if specified):
```bash
npm start
```

### 🧪 Run Tests
Executes the integration tests suite with Jest:
```bash
npm test
```

### 🧹 Linting
Checks the codebase for lint issues:
```bash
npm run lint
```
Automatically fixes simple lints (spacing, semicolons):
```bash
npm run lint:fix
```

### ✨ Formatting
Applies Prettier code format rules:
```bash
npm run format
```

---

## API Documentation

### Base URL
`http://localhost:5000`

### Endpoints

| Method | Endpoint | Query Options | Description |
| :--- | :--- | :--- | :--- |
| **GET** | `/health` | None | Returns Server health status and timing |
| **GET** | `/api/items` | `category=xxx`, `inStock=true/false` | Retrieves all items with optional query filter |
| **GET** | `/api/items/:id` | None | Retrieves a specific item by its ID |
| **POST** | `/api/items` | None | Creates a new item (expects JSON body) |
| **PUT** | `/api/items/:id` | None | Updates properties of an existing item (expects JSON body) |
| **DELETE**| `/api/items/:id` | None | Deletes an item by its ID |

### JSON Request Body Examples

#### Create Item (`POST /api/items`)
```json
{
  "name": "Chicken Tikka Masala",
  "price": 14.99,
  "category": "Mains",
  "inStock": true
}
```

#### Update Item (`PUT /api/items/:id`)
```json
{
  "price": 15.99,
  "inStock": false
}
```
