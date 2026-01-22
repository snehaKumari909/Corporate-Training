const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const passport = require("passport");
const session = require("cookie-session");
require("dotenv").config();
require("./config/passport")(); // Passport strategies
const path = require("path");


//Trainee
const traineeRoutes = require('./routes/traineeRoutes');


const authRoutes = require("./routes/authRoutes.js");
const courseRoutes = require("./routes/courseRoutes.js"); //registers all course-related API endpoints under /api/courses.
const app = express();


app.use("/uploads", express.static(path.join(__dirname, "uploads")));//Certificate Download
app.use("/api/quiz", require("./routes/quizRoutes"));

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

// Serve Uploaded Files
app.use("/uploads", express.static(path.join(__dirname, "uploads")));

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
app.use("/api/trainee", traineeRoutes);

// MongoDB connection
mongoose
  .connect(process.env.MONGO_URI, { useNewUrlParser: true, useUnifiedTopology: true })
  .then(() => console.log("MongoDB connected"))
  .catch((err) => console.log("MongoDB connection error:", err));

// Routes
app.use("/api/auth", authRoutes);
app.use("/api/courses", courseRoutes);  


// Home route (optional)
app.get("/", (req, res) => {
  res.send("Server is running!");
});

const PORT = process.env.PORT || 8080;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
