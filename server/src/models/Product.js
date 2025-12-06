const mongoose = require("mongoose");

const ProductSchema = new mongoose.Schema({
  name: String,
  price: Number, // stored in cents
  image: String
});

module.exports = mongoose.model("Product", ProductSchema);
