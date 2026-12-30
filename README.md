# REST API CRUD

A RESTful CRUD API built with **Express 5**, **CORS**, and **body-parser**, paired with a static frontend served from `public/`.

## Features
- `GET /api/items` — Retrieve all items
- `POST /api/items` — Create a new item (validates `name` and `description`)
- `PUT /api/items/:id` — Update an existing item
- `DELETE /api/items/:id` — Delete an item
- Static web interface in `public/`

## Tech Stack
- Node.js
- Express 5
- CORS & body-parser

## Getting Started

```bash
npm install
node server.js
```

The server runs on `http://localhost:3000`.
