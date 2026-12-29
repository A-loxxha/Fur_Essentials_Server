require("dotenv").config();
const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const app = express();
app.use(cors({ origin: ["https://a-loxxha.github.io", "http://localhost:5173"] }));

const Product = mongoose.model("Product", new mongoose.Schema({
  id: String, title: String, description: String, price: Number,
  category: String, brand: String, thumbnail: String,
}));

app.get("/products", async (req, res) => {
  res.json(await Product.find());
});

app.get("/products/:id", async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);
    if (!product) return res.status(404).json({ error: "Not found" });
    res.json(product);
  } catch (err) {
    res.status(400).json({ error: "Invalid product ID" });
  }
});

mongoose.connect(process.env.MONGO_URI).then(() => {
  app.listen(process.env.PORT || 4000, () => console.log("API running"));
});