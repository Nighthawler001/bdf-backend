import dotenv from "dotenv";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Load .env explicitly
dotenv.config({ path: path.join(__dirname, ".env") });

import express from "express";
import cors from "cors";
import testEmailRoute from "./routes/testEmail.js";

const app = express();

app.use(cors());
app.use(express.json());

// Root test route
app.get("/", (req, res) => {
  res.send("🚀 BDF Seafoods Backend is running (DEV)");
});

// Email test route (DEV only)
if (process.env.NODE_ENV !== "production") {
  app.use("/api", testEmailRoute);
}

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`🚀 Server running at http://localhost:${PORT}`);
});
