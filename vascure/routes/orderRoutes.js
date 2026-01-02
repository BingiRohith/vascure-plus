const express = require("express");
const router = express.Router();
const Order = require("../models/Orders");

router.post("/create", async (req, res) => {
  try {
    const order = new Order(req.body);
    await order.save();
    res.json({ success: true });
  } catch (err) {
    res.status(500).json({ success: false });
  }
});

// GET ALL ORDERS (Admin / Doctor)
router.get("/all", async (req, res) => {
  try {
    const orders = await Order.find().sort({ createdAt: -1 });
    res.json(orders);
  } catch (error) {
    console.error("FETCH ORDERS ERROR:", error);
    res.status(500).json({ message: "Error fetching orders" });
  }
});

module.exports = router;
