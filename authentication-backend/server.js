require("dotenv").config();
if (!process.env.JWT_SECRET) throw new Error("Set JWT_SECRET in the backend environment");
const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const authRoutes = require("./routes/auth");
const app = express();

//Middleware
app.use(cors({ origin: process.env.CLIENT_URL || "http://localhost:5173" }));
app.use(express.json());

app.get("/api/health", (_req, res) => {
  const storage = process.env.STORAGE_MODE || "persistent";
  const ready = mongoose.connection.readyState === 1;
  res.set("Cache-Control", "no-store");
  if (!ready) return res.status(503).json({ status: "unavailable", storage });
  res.json({ status: "ok", storage });
});
// test route
app.get("/", (req, res) => {
  res.send("Login-Register  API running");
});

//DB connect
mongoose.connect(process.env.MONGO_URI || "mongodb://127.0.0.1:27017/login_register", { maxPoolSize: 5, minPoolSize: 0, maxIdleTimeMS: 60000 })
.then(() => console.log("MongoDB connected"))
.catch(err => { console.error("MongoDB connection failed", err.name); process.exit(1); });

// start server
app.listen(process.env.PORT || 5000, () => console.log("Authentication API ready"));

app.use("/api/auth", authRoutes);
