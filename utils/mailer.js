import { Resend } from "resend";

// Create Resend client only when needed
const getResendClient = () => {
  if (!process.env.RESEND_API_KEY) {
    throw new Error("RESEND_API_KEY is missing");
  }
  return new Resend(process.env.RESEND_API_KEY);
};

// 📧 Customer Order Receipt
export const sendCustomerReceipt = async (to, order) => {
  const resend = getResendClient();

  await resend.emails.send({
    from: process.env.EMAIL_FROM,
    to,
    subject: `🧾 Order Confirmation – ${order.id}`,
    html: `
      <div style="font-family: Arial, sans-serif; background:#f6f6f6; padding:20px;">
        <div style="max-width:600px; margin:auto; background:#ffffff; padding:20px; border-radius:8px;">
          <h2 style="color:#0a7c5f; text-align:center;">🦐 BDF Seafoods</h2>
          <p>Thank you for your order!</p>

          <table style="width:100%; border-collapse:collapse;">
            <tr>
              <td style="padding:8px; border:1px solid #ddd;"><b>Order ID</b></td>
              <td style="padding:8px; border:1px solid #ddd;">${order.id}</td>
            </tr>
            <tr>
              <td style="padding:8px; border:1px solid #ddd;"><b>Email</b></td>
              <td style="padding:8px; border:1px solid #ddd;">${order.email}</td>
            </tr>
            <tr>
              <td style="padding:8px; border:1px solid #ddd;"><b>Total</b></td>
              <td style="padding:8px; border:1px solid #ddd;">₹${order.total}</td>
            </tr>
          </table>

          <p style="margin-top:20px;">🐟 Fresh • Hygienic • Fast Delivery</p>
          <p style="font-size:12px; color:#777;">© ${new Date().getFullYear()} BDF Seafoods</p>
        </div>
      </div>
    `,
  });
};

// 📧 Admin Order Alert (PASTE HERE)
export const sendAdminAlert = async (order) => {
  const resend = getResendClient();

  await resend.emails.send({
    from: process.env.EMAIL_FROM,
    to: process.env.ADMIN_EMAIL,
    subject: "🛒 New Order Received – BDF Seafoods",
    html: `
      <h2>New Order Alert</h2>
      <p><b>Order ID:</b> ${order.id}</p>
      <p><b>Customer Email:</b> ${order.email}</p>
      <p><b>Total:</b> ₹${order.total}</p>
    `,
  });
};
