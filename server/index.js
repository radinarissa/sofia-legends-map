require("dotenv").config();
const express = require("express");
const cors = require("cors");
const mongoose = require("mongoose");

const legendRoutes = require("./routes/legends");
const authRoutes = require("./routes/auth");
const commentRoutes = require("./routes/comments");
const ratingRoutes = require("./routes/ratings");
const userRoutes = require("./routes/users");
const adminRoutes = require("./routes/admin");
const walkRoutes = require("./routes/walks");
const { notFound, errorHandler } = require("./middleware/errorHandler");

if (!process.env.MONGODB_URI || !process.env.JWT_SECRET) {
  console.error("Липсва MONGODB_URI или JWT_SECRET в server/.env");
  process.exit(1);
}

const app = express();

const allowedOrigins = process.env.CLIENT_URL ? process.env.CLIENT_URL.split(",") : true;
app.use(cors({ origin: allowedOrigins }));
app.use(express.json());

app.get("/api/health", (req, res) => {
  res.json({
    status: "ok",
    database: mongoose.connection.readyState === 1 ? "connected" : "disconnected",
  });
});

app.use("/api/legends", legendRoutes);
app.use("/api/auth", authRoutes);
app.use("/api", commentRoutes); 
app.use("/api", ratingRoutes); 
app.use("/api/users", userRoutes);
app.use("/api/admin", adminRoutes);
app.use("/api/routes", walkRoutes);
app.use(notFound);
app.use(errorHandler);

const PORT = process.env.PORT || 5000;

mongoose
  .connect(process.env.MONGODB_URI)
  .then(() => {
    console.log("Свързан с MongoDB");
    app.listen(PORT, () => {
      console.log(`Сървърът работи на http://localhost:${PORT}`);
    });
  })
  .catch((err) => {
    console.error("Грешка при свързване с MongoDB:", err.message);
    process.exit(1);
  });