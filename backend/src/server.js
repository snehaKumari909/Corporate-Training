const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const passport = require("passport");
const session = require("cookie-session");
require("dotenv").config();
require("./config/passport")(); // Passport strategies

const authRoutes = require("./routes/authRoutes.js");

const app = express();

// CORS setup
app.use(
  cors({
    origin: process.env.FRONTEND_URL || "http://localhost:5173",
    methods: ["GET", "POST", "DELETE", "PATCH", "PUT"],
    credentials: true, // needed for cookies
  })
);

// JSON parsing
app.use(express.json());

// Cookie session setup
app.use(
  session({
    name: "session",
    keys: ["secretkey"], // change this in production
    maxAge: 24 * 60 * 60 * 1000, // 1 day
  })
);

// Initialize Passport
app.use(passport.initialize());
app.use(passport.session());

// MongoDB connection
mongoose
  .connect(process.env.MONGO_URI, { useNewUrlParser: true, useUnifiedTopology: true })
  .then(() => console.log("MongoDB connected"))
  .catch((err) => console.log("MongoDB connection error:", err));

// Routes
app.use("/api/auth", authRoutes);

// Home route (optional)
app.get("/", (req, res) => {
  res.send("Server is running!");
});

const PORT = process.env.PORT || 8080;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
