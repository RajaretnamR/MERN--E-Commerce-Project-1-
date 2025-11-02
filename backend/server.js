import express from "express";
import cors from "cors";
import dotenv from "dotenv";

import { products } from "./data/product.js";

// ENV file ah call paniruken :
dotenv.config();

import{ connectDB } from "./config/db.js";

import productRoutes from "./routes/productRoutes.js";
import authRoutes from "./routes/authRoutes.js"
import orderRoutes from "./routes/orderRoutes.js"

console.log(process.env.PORT);

// Create Express :
const app = express();

// Middleware :
app.use(cors()); // This is allow Frontend api Call
app.use(express.json()); // This is convert the Data into JSON Format to Body

// Normal Check :
app.get("/", (req, res) => {
  res.json({
    ok: true,
    service: "Stoz-store-hi",
  });
});

//Health check
app.get("/health ", (req, res) => {
  res.json({
    ok: true,
    service: "Stoz-store-API",
  });
});

// Real API Routes Checking :
app.use("/api/products", productRoutes);
app.use("/api/auth" , authRoutes);
app.use("/api/orders" , orderRoutes);

// // Product List :
// app.get("/api/products", (req, res) => {
//   res.json(products);
// });

// To GET product Details Using ID :
app.get("/api/products/:id", (req, res) => {
  console.log(req.params.id);

  const item = products.find((p) => p._id === req.params.id);

  if (!item)
    return res.status(404).json({ message: "Product not found bro..!!" });

  res.json(item);
});

const PORT = process.env.PORT || 4000;

async function start() {
  await connectDB(process.env.MONGODB_URI);

  app.listen(PORT, () => {
    console.log(`The Server is Running - ${PORT}`);
  });
}

start();
