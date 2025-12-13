import dotenv from "dotenv";
import path from "path";
import { fileURLToPath } from "url";

// Fix __dirname for ES modules
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// 🔴 LOAD ENV FIRST (VERY IMPORTANT)
dotenv.config({ path: path.join(__dirname, ".env") });



// ✅ Now import everything else
import express from "express";
import cors from "cors";
import connectDB from "./config/db.js";
import orderRoutes from "./routes/orderRoutes.js";

const app = express();

// Middlewares
app.use(cors());
app.use(express.json());

// Root test route
app.get("/", (req, res) => {
  res.send("🚀 BDF Seafoods Backend is running");
});

// Routes
app.use("/api", orderRoutes);

// 🔴 Connect DB AFTER env is loaded
connectDB();

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`🚀 Server running at http://localhost:${PORT}`);
});
