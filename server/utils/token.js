import jwt from "jsonwebtoken";
export const createToken = (user) => jwt.sign(
  { sub: user._id.toString() }, process.env.JWT_SECRET,
  { expiresIn: process.env.JWT_EXPIRES_IN || "7d" }
);
export const publicUser = (user) => ({
  id: user._id, name: user.name, email: user.email,
  avatar: user.avatar, targetRole: user.targetRole, skills: user.skills
});
