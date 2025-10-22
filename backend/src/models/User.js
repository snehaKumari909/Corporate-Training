const mongoose = require("mongoose");

const userSchema = new mongoose.Schema({
  name: { type: String, required: true, trim: true },
  email: { type: String, required: true, unique: true, lowercase: true },
  password: { type: String }, // can be null for OAuth users
  role: { type: String, enum: ["admin", "trainer", "trainee"], default: "trainee" },
 
  provider: { type: String, enum: ["local", "google", "linkedin"], default: "local" },
  providerId: { type: String, default: " "}, // id from OAuth provider



 
  
}, { timestamps: true });

module.exports = mongoose.model("User", userSchema);
