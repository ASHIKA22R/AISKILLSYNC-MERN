import bcrypt from "bcryptjs";
import { OAuth2Client } from "google-auth-library";
import User from "../models/User.js";
import { createToken, publicUser } from "../utils/token.js";

const googleClient = new OAuth2Client(process.env.GOOGLE_CLIENT_ID);

export async function register(req, res, next) {
  try {
    const { name, email, password } = req.body;
    if (!name || !email || !password || password.length < 8)
      return res.status(400).json({ message: "Name, valid email and password (8+ characters) are required" });
    const normalized = email.toLowerCase().trim();
    if (await User.findOne({ email: normalized }))
      return res.status(409).json({ message: "An account with this email already exists" });
    const hash = await bcrypt.hash(password, 12);
    const user = await User.create({ name, email: normalized, password: hash });
    res.status(201).json({ token: createToken(user), user: publicUser(user) });
  } catch (e) { next(e); }
}

export async function login(req, res, next) {
  try {
    const { email, password } = req.body;
    const user = await User.findOne({ email: String(email || "").toLowerCase().trim() }).select("+password");
    if (!user || !user.password || !(await bcrypt.compare(password || "", user.password)))
      return res.status(401).json({ message: "Invalid email or password" });
    res.json({ token: createToken(user), user: publicUser(user) });
  } catch (e) { next(e); }
}

export async function googleLogin(req, res, next) {
  try {
    if (!process.env.GOOGLE_CLIENT_ID) return res.status(503).json({ message: "Google login is not configured" });
    const { credential } = req.body;
    if (!credential) return res.status(400).json({ message: "Google credential is required" });
    const ticket = await googleClient.verifyIdToken({ idToken: credential, audience: process.env.GOOGLE_CLIENT_ID });
    const p = ticket.getPayload();
    if (!p?.email || !p.email_verified) return res.status(401).json({ message: "Google email is not verified" });
    let user = await User.findOne({ email: p.email.toLowerCase() });
    if (!user) user = await User.create({ name: p.name || "Student", email: p.email.toLowerCase(), googleId: p.sub, avatar: p.picture });
    else if (!user.googleId) { user.googleId = p.sub; user.avatar = p.picture; await user.save(); }
    res.json({ token: createToken(user), user: publicUser(user) });
  } catch (e) { next(e); }
}

export async function me(req, res) { res.json({ user: publicUser(req.user) }); }
