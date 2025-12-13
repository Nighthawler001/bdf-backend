import express from "express";
import { sendCustomerReceipt, sendAdminAlert } from "../utils/mailer.js";

const router = express.Router();

router.get("/test-email", async (req, res) => {
  try {
    const order = {
      id: "TEST-001",
      total: 499,
      email: process.env.EMAIL_USER,
    };

    await sendCustomerReceipt(order.email, order);
    await sendAdminAlert(order);

    res.json({
      success: true,
      message: "Emails sent successfully",
    });
  } catch (error) {
    console.error("Email error:", error);
    res.status(500).json({
      success: false,
      error: error.message,
    });
  }
});

export default router;
