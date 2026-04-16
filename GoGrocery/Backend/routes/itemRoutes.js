
const express = require('express');
const router = express.Router();
const Item = require('../models/Item'); // Import your Item model

// Add a new item
router.post('/add', async (req, res) => {
  const { title, price, quantity } = req.body;

  if (!title || !price || !quantity) {
    return res.status(400).json({ message: 'All fields are required' });
  }

  try {
    const newItem = new Item({ title, price, quantity });
    await newItem.save();
    res.status(201).json({ message: 'Item added successfully', item: newItem });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
});

module.exports = router;

















// const express = require('express');
// const router = express.Router();
// const itemController = require('../controllers/itemController');

// // Get all items
// router.get('/', itemController.getAllItems);

// // Add a new item
// router.post('/', itemController.addItem);

// // Update an item
// router.put('/:id', itemController.updateItem);

// // Delete an item
// router.delete('/:id', itemController.deleteItem);

// module.exports = router;




// const express = require("express");
// const router = express.Router();
//  // Ensure correct path
// const Item = require('../models/item'); 

// // Route to Add Item
// router.post("/add-item", async (req, res) => {
//   try {
//     const { title, price, quantity, image } = req.body;

//     if (!title || !price || !quantity || !image) {
//       return res.status(400).json({ message: "All fields are required." });
//     }

//     // Save to DB
//     const newItem = new Item({ title, price, quantity, image });
//     await newItem.save();

//     res.status(201).json({ message: "Item added successfully!" });
//   } catch (error) {
//     console.error("Error adding item:", error);
//     res.status(500).json({ message: "Server error" });
//   }
// });

// module.exports = router;



// const express = require('express');
// const router = express.Router();
// const Item = require('../models/item'); // Ensure correct path

// // Get all items
// router.get('/', async (req, res) => {
//     try {
//         const items = await Item.find();
//         res.json(items);
//     } catch (err) {
//         res.status(500).json({ message: err.message });
//     }
// });

// // Create a new item
// router.post('/', async (req, res) => {
//     const { name, description, price, category, imageUrl } = req.body;
//     if (!name || !description || !price || !category) {
//         return res.status(400).json({ message: 'All fields except imageUrl are required' });
//     }

//     try {
//         const newItem = new Item({ name, description, price, category, imageUrl });
//         const savedItem = await newItem.save();
//         res.status(201).json(savedItem);
//     } catch (err) {
//         res.status(400).json({ message: err.message });
//     }
// });

// module.exports = router;



// const express = require('express');
// const router = express.Router();
// const Item = require('../models/item');

// router.post('/add', async (req, res) => {
//     try {
//         const { name, price, quantity } = req.body;
//         if (!name || !price || !quantity) {
//             return res.status(400).json({ message: "All fields are required: name, price, quantity" });
//         }
//         const newItem = new Item({ name, price, quantity });
//         await newItem.save();
//         res.status(201).json(newItem);
//     } catch (error) {
//         res.status(500).json({ error: error.message });
//     }
// });

// module.exports = router;



