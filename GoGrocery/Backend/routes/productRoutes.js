const express = require("express");
const Product = require("../models/productModel"); // Ensure correct import

const router = express.Router();

// POST API to add products
router.post("/add", async (req, res) => {
  try {
    const { image, title, price, quantity } = req.body;

    const newProduct = new Product({ image, title, price, quantity });
    await newProduct.save();

    res.status(201).json({ message: "Product saved successfully!", product: newProduct });
  } catch (error) {
    res.status(500).json({ message: "Error saving product", error });
  }
});

// // GET API to fetch all products
// router.get("/", async (req, res) => {
//   try {
//     const products = await Product.find();
//     res.json(products);
//   } catch (error) {
//     res.status(500).json({ message: "Error fetching products", error });
//   }
// });

// API to fetch all products
router.get("/products", async (req, res) => {
  try {
    const products = await Product.find(); // Get all products from DB
    res.status(200).json(products); // Send products as JSON
  } catch (error) {
    res.status(500).json({ message: "Error fetching products", error });
  }
});
module.exports = router;
