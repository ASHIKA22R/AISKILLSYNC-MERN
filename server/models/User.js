import mongoose from "mongoose";
const userSchema = new mongoose.Schema({
  name: { type: String, required: true, trim: true },
  email: { type: String, required: true, unique: true, lowercase: true, trim: true },
  password: { type: String, select: false },
  googleId: { type: String, sparse: true },
  avatar: String,
  targetRole: { type: String, default: "Software Developer" },
  skills: { type: [String], default: [] }
}, { timestamps: true });
export default mongoose.model("User", userSchema);
