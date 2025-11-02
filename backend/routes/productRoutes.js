import { Router } from "express";
import { Product } from "../models/Product.js";

//First Na router ah connect pannite :
const router = Router();


router.get("/" , async(req,res) => {
    const items = await Product.find({});

    res.json(items);
})



//Using GET Method & THe End Point is "/api/products" :
router.get("/:id", async (req, res) => {
  // const items = await Product.find({});
  // res.json(items);

  try {
    const item = await Product.findById(req.params.id);

    console.log(req.params);
    if (!item)
      return res.status(404).json({ message: "Product Note Found..!!" });

    res.json(item);
  } catch {
    return res.status(400).json({ message: "Invalid Product id " });
  }
});

export default router;
