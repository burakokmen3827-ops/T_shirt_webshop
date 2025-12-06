const express = require("express");
const router = express.Router();

console.log("Products route loaded!");

router.get("/", (req, res) => {
  console.log(" PRODUCTS GET ");
  res.json([{ name: "test ürün", price: 1234 }]);
});

module.exports = router;