import express from "express";
import { sendCustomerReceipt, sendAdminAlert } from "../utils/mailer.js";
import Order from "../models/Order.js";

const router = express.Router();

router.post("/orders", async (req, res) => {
  try {
    const { id, email, total } = req.body;

    if (!id || !email || !total) {
      return res.status(400).json({
        success: false,
        message: "Invalid order data",
      });
    }

    // Save order to MongoDB
    const savedOrder = await Order.create({
      orderId: id,
      email,
      total,
    });

    // Send emails
    await sendCustomerReceipt(email, { id, email, total });
    await sendAdminAlert({ id, email, total });

    res.status(201).json({
      success: true,
      message: "Order placed successfully",
      order: savedOrder,
    });
  } catch (error) {
    console.error("Order API Error:", error);
    res.status(500).json({
      success: false,
      message: "Order failed",
    });
  }
});

export default router;
