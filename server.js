// server.js
const express = require("express");
const path = require("path");

const app = express();
const PORT = 3000;

const products = [
  { id: 1, name: "Laptop Pro 14", category: "Electronics", price: 120000, inStock: true },
  { id: 2, name: "Ergo Keyboard", category: "Accessories", price: 3500, inStock: true },
  { id: 3, name: "Wooden Desk", category: "Furniture", price: 15000, inStock: false },
  { id: 4, name: "Noise Canceling Headphones", category: "Electronics", price: 8000, inStock: true },
  { id: 5, name: "Desk Lamp", category: "Home Decor", price: 1200, inStock: false }
];

app.use(express.static(path.join(__dirname, "public")));

app.get("/products", (req, res) => {
  res.json(products);
});

app.get("/products/categories", (req, res) => {
  const categories = Array.from(new Set(products.map(p => p.category)));
  res.json({ categories });
});

app.get("/products/instock", (req, res) => {
  res.json(products.filter(p => p.inStock));
});

app.listen(PORT, () => {
  console.log("Server running at http://localhost:" + PORT);
});
