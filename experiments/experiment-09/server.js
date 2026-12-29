const express = require("express");
const mongoose = require("mongoose");
const studentRoutes = require("./routes");
const app = express();
const PORT = process.env.PORT || 5000;
app.use(express.json());
app.use("/students", studentRoutes);
async function startServer() {
  try {
    await mongoose.connect(process.env.MONGODB_URI || "mongodb://127.0.0.1:27017/studentDB");
    console.log("MongoDB connected");
    app.listen(PORT, () => console.log(`API running at http://localhost:${PORT}`));
  } catch (error) {
    console.error("MongoDB connection failed:", error.message);
    process.exit(1);
  }
}
startServer();
