


const express = require("express");
const mongoose = require("mongoose");
const dotenv = require("dotenv");
const fs = require("fs");
const path = require("path");
const cors = require("cors");
const bcrypt = require("bcrypt");
require('dotenv').config();
const Product = require("./models/productModel");
const {OpenAI} = require('openai');
const multer = require("multer");
// import { PaymentConfiguration } from '@stripe/stripe-react-native';
const { Server } = require("socket.io");
// PaymentConfiguration.init('pk_test_51QoLECRqVKdLefAcLrjfE6oLHScT5DGgQww64orvIJlqnwmYFN0p7AkSn55ljU0IH1uwOBNn2Tthlr1kOQ72G8F600Qdwpjilq');
const stripe = require("stripe")(process.env.STRIPE_SECRET_KEY); // Securely load from .env
const adminRoutes = require('./routes/adminRoutes');
const router = express.Router();
const orderRoutes = require('./routes/orderRoutes');
const itemRoutes = require('./routes/itemRoutes'); 
const productRoutes = require("./routes/productRoutes"); // Ensure correct path
require('dotenv').config();

const userRoutes = require("./routes/userRoutes");
// ✅ Middleware
// dotenv.config(); // Load environment variables
const app = express();
app.use(express.json({ limit: '50mb' })); 
app.use(express.urlencoded({ limit: '50mb', extended: true }));

const PORT = 5000;

// ✅ Import the User model
const User = require("./models/userModel"); // Ensure this file exists and is correctly defined
const Admin = require("./models/adminModel");
// Initialize OpenAI API

const openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });


mongoose.connect(process.env.MONGO_URI, {
  useNewUrlParser: true,
  useUnifiedTopology: true,
  tlsAllowInvalidCertificates: true, // Allow TLS if there's a mismatch
})
.then(() => console.log('MongoDB Connected'))
.catch(err => console.error('MongoDB connection error:', err));

// ✅ Middleware
app.use(express.json());
// app.use(cors());
app.use(cors({
  origin: '*', // Replace with your frontend IP if needed
  methods: ['GET', 'POST', 'PUT', 'DELETE'],
  allowedHeaders: ['Content-Type', 'Authorization']
}));

app.use(express.static("public"));
 // Handle JSON data
app.use(express.urlencoded({ extended: true })); 
// Use Item Routes
app.use("/api/items", itemRoutes);

app.use('/api/admin', adminRoutes); // Ensure this is present in app.js
// Routes
app.use('/api/orders', orderRoutes);
app.use("/api", userRoutes);
app.use('/api/admin', router);
// app.use("/products", productRoutes);
app.use("/api", productRoutes);
// app.use('/images', express.static('public/images'));
app.use('/images', express.static('public/images'));

// ✅ User Registration
app.post("/signup", async (req, res) => {
  try {
    const { username, password } = req.body;
    const hashedPassword = await bcrypt.hash(password, 10);
    const newUser = new User({ username, password: hashedPassword });
    await newUser.save();
    res.status(201).json({ message: "User registered successfully" });
  } catch (error) {
    console.error("Registration Error:", error);
    res.status(500).json({ message: "Server error" });
  }
});

// ✅ User Login
app.post("/login", async (req, res) => {
  try {
    const { username, password } = req.body;
    const user = await User.findOne({ username });

    if (!user) {
      return res.status(400).json({ message: "User not found" });
    }
    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(400).json({ message: "Invalid credentials" });
    }
    res.json({ message: "Login successful" });
  } catch (error) {
    console.error("Login Error:", error);
    res.status(500).json({ message: "Server error" });
  }
});

//✅ Get Data from restaurantChains.json
app.get("/top-restaurant-chains", (req, res) => {
  const filePath = path.join(__dirname, "data/restaurantChains.json");

  fs.readFile(filePath, "utf8", (err, data) => {
    if (err) {
      console.error("Error reading file:", err);
      res.status(500).send("Internal Server Error");
      return;
    }

    try {
      const restaurantChains = JSON.parse(data);
      res.json(restaurantChains);
    } catch (error) {
      console.error("Error parsing JSON:", error);
      res.status(500).send("Internal Server Error");
    }
  });
});



// ✅ Admin Signup Route
router.post('/admin-signup', async (req, res) => {
  const { username, password } = req.body;

  // Validate inputs
  if (!username || !password) {
    return res.status(400).json({ message: 'Username and password are required' });
  }

  // Check if the username already exists
  const existingAdmin = await User.findOne({ username });
  if (existingAdmin) {
    return res.status(400).json({ message: 'Username already exists' });
  }

  // Hash the password before storing
  const hashedPassword = await bcrypt.hash(password, 10);

  // Create new admin user
  const newAdmin = new User({
    username,
    password: hashedPassword,
    isAdmin: true, // Marking the user as an admin
  });

  try {
    await newAdmin.save();
    res.status(200).json({ message: 'Admin created successfully' });
  } catch (error) {
    res.status(500).json({ message: 'Error creating admin' });
  }
});

// ✅ Admin Login Route
router.post('/admin-login', async (req, res) => {
  const { username, password } = req.body;

  // Validate inputs
  if (!username || !password) {
    return res.status(400).json({ message: 'Username and password are required' });
  }

  try {
    // Find the admin user by username
    const admin = await User.findOne({ username, isAdmin: true });
    if (!admin) {
      return res.status(401).json({ message: 'Admin not found' });
    }

    const isMatch = await bcrypt.compare(password, admin.password);

    if (!isMatch) {
      return res.status(401).json({ message: 'Invalid credentials' });
    }

    res.json({ message: 'Admin login successful' });
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
});

// ✅ Stripe Payment Intent API
app.post("/create-payment-intent", async (req, res) => {
  try {
    const { amount, currency } = req.body;

    if (!amount || !currency) {
      return res.status(400).json({ error: "Amount and currency are required" });
    }

    // Create a PaymentIntent with Stripe
    const paymentIntent = await stripe.paymentIntents.create({
      amount: amount * 100, // Convert to smallest currency unit (cents for INR)
      currency,
      payment_method_types: ["card"],
      //product data add chyli..
    });

    res.json({ clientSecret: paymentIntent.client_secret });
  } catch (error) {
    console.error("Stripe Payment Error:", error);
    res.status(500).json({ error: "Failed to create payment intent" });
  }
});

// ✅ Define Item Schema
const itemSchema = new mongoose.Schema({
  title: String,
  image: String,
  price: Number,
  quantity: Number
});
const Item = mongoose.models.Item || mongoose.model("Item", itemSchema);
// Configure Multer Storage
const storage = multer.diskStorage({
  destination: "./upload/",
  filename: (req, file, cb) => {
    cb(null, file.fieldname + "-" + Date.now() + path.extname(file.originalname));
  },
});

const upload = multer({ storage: storage });


app.post("/api/items/add", upload.single("image"), async (req, res) => {
  try {
    console.log(req.body,"success267",);
    
    const { title, price, quantity } = req.body;

    if (!title || !price || !quantity || !req.file) {
     console.log({ message: "All fields are required (image, title, price, quantity)" }, "success272");
    return res.status(400).json({ message: "All fields are required (image, title, price, quantity)" });
    
    }

    const newItem = new Item({
      title,
      image: `http://192.168.0.123:${PORT}/uploads/${req.file.filename}`,
      price,
      quantity
    });
console.log(newItem,"success283");
    await newItem.save();
    
    res.status(201).json({ message: "Item successfully added", item: newItem });

  } catch (error) {
    console.error("Error adding item:", error);
    res.status(500).json({ message: "Server error" });
  }
});


// ✅ Get All Items API (for fetching in User Home Screen)
app.get("/api/items", async (req, res) => {
  try {
    const items = await Item.find();
    res.status(200).json(items);
  } catch (error) {
    console.error("Error fetching items:", error);
    res.status(500).json({ message: "Server error" });
  }
});

// // Order Schema
// const orderSchema = new mongoose.Schema({
//   userId: { type: String, required: true }, // Ensure orders are linked to a specific user
//   items: { type: Array, required: true },
//   total: { type: Number, required: true },
//   paymentMethod: { type: String, required: true },
//   upiProvider: { type: String, default: null },
//   orderDate: { type: Date, default: Date.now },
// });

// // const Order = mongoose.model('Order', orderSchema);

// // 📌 ✅ **Store an order with userId**
// app.post('/orders', async (req, res) => {
//   try {
//     const { userId, items, total, paymentMethod, upiProvider } = req.body;

//     if (!userId) {
//       return res.status(400).json({ error: 'User ID is required' });
//     }

//     const newOrder = new Order({
//       userId,
//       items,
//       total,
//       paymentMethod,
//       upiProvider,
//     });

//     await newOrder.save();
//     res.status(201).json({ message: 'Order placed successfully', order: newOrder });
//   } catch (error) {
//     res.status(500).json({ error: 'Error placing order', details: error.message });
//   }
// });

// // 📌 ✅ **Fetch orders for a specific user**
// app.get('/orders', async (req, res) => {
//   try {
//     const { userId } = req.query; // Get userId from request query

//     if (!userId) {
//       return res.status(400).json({ error: 'User ID is required' });
//     }

//     const userOrders = await Order.find({ userId }); // Fetch only orders for that user
//     res.status(200).json(userOrders);
//   } catch (error) {
//     res.status(500).json({ error: 'Error fetching orders', details: error.message });
//   }
// });

// ✅ Upload Route (If needed separately)
app.post("/upload", upload.single("image"), (req, res) => {
  if (!req.file) {
    return res.status(400).json({ message: "No file uploaded!" });
  }


  res.status(200).json({
    message: "Image uploaded successfully!",
    filePath: `http://192.168.0.123:${PORT}/uploads/${req.file.filename}`,
  });
});
app.use("/uploads", express.static(path.join(__dirname, "uploads")));

// Fetch all users
app.get("/api/users", async (req, res) => {
  try {
    const users = await User.find(); // Fetch users from MongoDB
    res.json(users);
  } catch (error) {
    console.error("Error fetching users:", error);
    res.status(500).json({ message: "Internal Server Error" });
  }
});
app.get("/products", async (req, res) => {
  try {
    if (!API_URL) return res.status(500).json({ message: "API URL not configured" });

    const response = await axios.get(`${API_URL}/products`);
    res.json(response.data);
  } catch (error) {
    console.error("Error fetching products:", error);
    res.status(500).json({ message: "Failed to fetch products" });
  }
});
app.post("/api/products", async (req, res) => {
  try {
    await Product.insertMany(req.body);
    res.status(201).json({ message: "Products added successfully" });
  } catch (error) {
    res.status(500).json({ error: "Failed to add products", details: error });
  }
});

app.post('/ai-chat', async (req, res) => {
  try {
    const { message } = req.body;
    if (!message) return res.status(400).json({ error: 'Message is required' });

    // Call OpenAI API for AI-generated response
    const completion = await openai.chat.completions.create({
      model: 'gpt-3.5-turbo',
      messages: [{ role: 'user', content: message }],
    });

    console.log('OpenAI Response:', completion); // Log response for debugging

    const aiResponse = completion.choices[0]?.message?.content || "Sorry, I couldn't understand that.";
    
    res.json({ reply: aiResponse });  // Sending the actual response
  } catch (error) {
    console.error('Error processing AI request:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// Serve static images from 'public/images' folder
app.use('/images', express.static(path.join(__dirname, 'public/images')));

// Start the server
app.listen(PORT, () => {
  console.log(`Server is listening at http://192.168.0.123:${PORT}`);
});








