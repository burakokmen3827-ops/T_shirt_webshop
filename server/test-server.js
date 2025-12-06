// test-server.js (SÜPER BASİT TEST)
const express = require("express");
const app = express();

app.get("/", (req, res) => {
  res.send("Test server is running");
});

app.get("/api/products", (req, res) => {
  res.json([
    { name: "Test Product 1", price: 1000 },
    { name: "Test Product 2", price: 2000 }
  ]);
});

const PORT = 5000;
app.listen(PORT, () => {
  console.log("🟢 TEST SERVER RUNNING on http://127.0.0.1:" + PORT);
});
