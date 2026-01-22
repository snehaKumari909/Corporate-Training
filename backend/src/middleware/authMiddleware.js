const jwt = require("jsonwebtoken");
const User = require("../models/User");

// ✅ Middleware to verify JWT and attach user to request
exports.protect = async (req, res, next) => {
  try {
    const authHeader = req.headers.authorization;

    if (!authHeader || !authHeader.startsWith("Bearer ")) {
      return res.status(401).json({ message: "No token provided" });
    }

    const token = authHeader.split(" ")[1];
    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    req.user = await User.findById(decoded.id).select("-password");
    if (!req.user) {
      return res.status(404).json({ message: "User not found" });
    }

    next();
  } catch (err) {
    console.error("Auth error:", err);
    res.status(401).json({ message: "Invalid or expired token" });
  }
};

// ✅ Allow only Admin or Trainer
exports.adminOrTrainerOnly = (req, res, next) => {
  if (req.user.role !== "admin" && req.user.role !== "trainer") {
    return res.status(403).json({ message: "Access denied. Admin or Trainer only." });
  }
  next();
};
