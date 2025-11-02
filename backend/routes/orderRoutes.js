import { Router } from "express";
import { authRequired } from "../middleware/auth.js";
import { Order } from "../models/Order.js";

const router = Router();

// Post /api/orders
router.post("/", authRequired, async (req, res) => {
  const { items, total } = req.body;

  if (!items?.length) return res.status(400).json({ message: "No Items" });

  const order = await Order.create({ user: req.user._id, items, total });

  res.status(201).json(order);
});

//Get /api/orders/my :
router.get("/my", authRequired , async (req,res) => {

    const orders = await Order.find({user:req.user._id});
    console.log("User ID from token:", req.user._id);
    res.json(orders);

});


export default router;
