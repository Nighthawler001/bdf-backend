import { Resend } from "resend";

const getResendClient = () => {
  if (!process.env.RESEND_API_KEY) {
    throw new Error("RESEND_API_KEY is missing");
  }
  return new Resend(process.env.RESEND_API_KEY);
};

export const sendCustomerReceipt = async (to, order) => {
  const resend = getResendClient();

  await resend.emails.send({
    from: process.env.EMAIL_FROM,
    to,
    subject: "Order Confirmation – BDF Seafoods",
    html: `
      <h2>Thank you for your order!</h2>
      <p><b>Order ID:</b> ${order.id}</p>
      <p><b>Total:</b> ₹${order.total}</p>
    `,
  });
};

export const sendAdminAlert = async (order) => {
  const resend = getResendClient();

  await resend.emails.send({
    from: process.env.EMAIL_FROM,
    to: process.env.ADMIN_EMAIL,
    subject: "🛒 New Order Received",
    html: `
      <h3>New Order Alert</h3>
      <p>Order ID: ${order.id}</p>
      <p>Customer Email: ${order.email}</p>
      <p>Total: ₹${order.total}</p>
    `,
  });
};
