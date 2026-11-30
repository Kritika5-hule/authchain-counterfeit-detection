const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const app = express();
app.use(express.json());
app.use(cors());

// MongoDB Local Connection (ya MongoDB Atlas connection string paste karein)
const MONGO_URI = "mongodb://localhost:27017/authchain_db";

mongoose
  .connect(MONGO_URI)
  .then(() => console.log("MongoDB Database Connected Successfully!"))
  .catch((err) => console.error("MongoDB Connection Error:", err));

// --- SCHEMAS & MODELS ---

// User Schema (Login/Signup)
const UserSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  password: { type: String, required: true },
  role: { type: String, default: "manufacturer" },
  createdAt: { type: Date, default: Date.now },
});

// Product Schema (Register Product)
const ProductSchema = new mongoose.Schema({
  name: { type: String, required: true },
  brand: { type: String, required: true },
  batch: { type: String, required: true, unique: true },
  serial: { type: String, required: true, unique: true },
  status: { type: String, default: "Registered on Ledger" },
  createdAt: { type: Date, default: Date.now },
});

const User = mongoose.model("User", UserSchema);
const Product = mongoose.model("Product", ProductSchema);

// --- API ROUTES ---

// 1. SIGNUP API
app.post("/api/auth/signup", async (req, res) => {
  try {
    const { name, email, password } = req.body;
    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(400).json({ error: "Email already exists!" });
    }
    const newUser = new User({ name, email, password });
    await newUser.save();
    res.status(201).json({ message: "User registered successfully!", user: newUser });
  } catch (err) {
    res.status(500).json({ error: "Signup failed!", details: err.message });
  }
});

// 2. LOGIN API
app.post("/api/auth/login", async (req, res) => {
  try {
    const { email, password } = req.body;
    const user = await User.findOne({ email, password });
    if (!user) {
      return res.status(401).json({ error: "Invalid email or password!" });
    }
    res.json({ message: "Login successful!", user });
  } catch (err) {
    res.status(500).json({ error: "Login failed!", details: err.message });
  }
});

// 3. REGISTER PRODUCT API
app.post("/api/products/register", async (req, res) => {
  try {
    const { name, brand, batch, serial } = req.body;
    const newProduct = new Product({ name, brand, batch, serial });
    await newProduct.save();
    res.status(201).json({ message: "Product registered in DB!", product: newProduct });
  } catch (err) {
    res.status(500).json({ error: "Product registration failed!", details: err.message });
  }
});

// 4. VERIFY / GET PRODUCTS API
app.get("/api/products/verify/:code", async (req, res) => {
  try {
    const code = req.params.code;
    const product = await Product.findOne({
      $or: [{ batch: code }, { serial: code }],
    });
    if (!product) {
      return res.status(404).json({ isAuthentic: false, message: "Counterfeit Detected / Unregistered Code" });
    }
    res.json({ isAuthentic: true, product });
  } catch (err) {
    res.status(500).json({ error: "Verification failed!", details: err.message });
  }
});

const PORT = 5000;
app.listen(PORT, () => console.log(`Server running on http://localhost:${PORT}`));