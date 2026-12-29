require("dotenv").config();
const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const app = express();
app.use(cors({ origin: ["https://a-loxxha.github.io/Fur_Essentials_Vet_Care/", "http://localhost:5173"] }));

const Product = mongoose.model("Product", new mongoose.Schema({
  id: String, title: String, description: String, price: Number,
  category: String, brand: String, thumbnail: String,
}));

app.get("/products", async (req, res) => {
  res.json(await Product.find());
});

app.get("/products/:id", async (req, res) => {
  const product = await Product.findOne({ id: req.params.id });
  product ? res.json(product) : res.status(404).json({ error: "Not found" });
});

mongoose.connect(process.env.MONGO_URI).then(() => {
  app.listen(process.env.PORT || 4000, () => console.log("API running"));
});