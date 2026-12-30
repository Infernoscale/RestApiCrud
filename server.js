const express = require("express");
const cors = require("cors");
const bodyParser = require("body-parser");

const app = express();
const PORT = 3000;

// Middleware
app.use(cors());
app.use(bodyParser.json());
app.use(express.static("public")); // Serve static files from 'public' directory

// In-memory data store
let items = [
  { id: 1, name: "Sample Item 1", description: "This is a sample item" },
  { id: 2, name: "Sample Item 2", description: "Another sample item" },
];
let nextId = 3;

// Routes

// GET /api/items - Retrieve all items
app.get("/api/items", (req, res) => {
  res.json(items);
});

// POST /api/items - Create a new item
app.post("/api/items", (req, res) => {
  const { name, description } = req.body;
  if (!name || !description) {
    return res.status(400).json({ error: "Name and description are required" });
  }
  const newItem = {
    id: nextId++,
    name,
    description,
  };
  items.push(newItem);
  res.status(201).json(newItem);
});

// PUT /api/items/:id - Update an item
app.put("/api/items/:id", (req, res) => {
  const id = parseInt(req.params.id);
  const { name, description } = req.body;

  const itemIndex = items.findIndex((item) => item.id === id);
  if (itemIndex === -1) {
    return res.status(404).json({ error: "Item not found" });
  }

  if (name) items[itemIndex].name = name;
  if (description) items[itemIndex].description = description;

  res.json(items[itemIndex]);
});

// DELETE /api/items/:id - Delete an item
app.delete("/api/items/:id", (req, res) => {
  const id = parseInt(req.params.id);
  const itemIndex = items.findIndex((item) => item.id === id);

  if (itemIndex === -1) {
    return res.status(404).json({ error: "Item not found" });
  }

  const deletedItem = items.splice(itemIndex, 1);
  res.json(deletedItem[0]);
});



// Start server
app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});
