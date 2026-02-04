const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const morgan = require("morgan");
const path = require("path");
const open = require("open").default; // ВАЖНО: .default
require("dotenv").config();

const app = express();

/* ================= Middleware ================= */
app.use(cors());
app.use(express.json());
app.use(morgan("dev"));

/* ================= MongoDB ================= */
mongoose
  .connect(process.env.MONGO_URI)
  .then(async () => {
    console.log("MongoDB connected");
    const { ensureIndexes } = require("./utils/indexes");
    await ensureIndexes();
    console.log("Indexes ensured");
  })
  .catch((err) => {
    console.error("MongoDB connection error:", err.message);
  });

/* ================= API Routes ================= */
app.use("/api/auth", require("./routes/authRoutes"));
app.use("/api/brands", require("./routes/brandRoutes"));
app.use("/api/tvs", require("./routes/tvRoutes"));
app.use("/api/orders", require("./routes/orderRoutes"));
app.use("/api/stats", require("./routes/statsRoutes"));

/* ================= Frontend ================= */
const FRONTEND_DIR = path.join(__dirname, "..", "frontend");
app.use(express.static(FRONTEND_DIR));

app.get("/", (req, res) => {
  res.sendFile(path.join(FRONTEND_DIR, "index.html"));
});

/* ================= Start Server ================= */
const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  const url = `http://localhost:${PORT}`;
  console.log(`🚀 Server running at ${url}`);
  open(url); // авто-открытие браузера
});
