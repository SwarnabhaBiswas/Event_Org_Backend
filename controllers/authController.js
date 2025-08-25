import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import Admin from "../models/Admin.js";

const generateToken = (id) =>
  jwt.sign({ id }, process.env.JWT_SECRET, { expiresIn: "7d" });

export const loginAdmin = async (req, res) => {
  const { email, password } = req.body;
  try {
    const admin = await Admin.findOne({ email });
    if (!admin) return res.status(400).json({ message: "Invalid credentials" });
    const isMatch = await bcrypt.compare(password, admin.password);
    if (!isMatch)
      return res.status(400).json({ message: "Invalid credentials" });
    const token = generateToken(admin._id);
    res.json({ _id: admin._id, email: admin.email, role: admin.role, token });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

export const createAdmin = async (req, res) => {
  if (req.admin.role !== "master") {
    return res
      .status(403)
      .json({ message: "Forbidden: Only master admin can create admins" });
  }
  const { email, password, role } = req.body;
  try {
    const exists = await Admin.findOne({ email });
    if (exists)
      return res.status(400).json({ message: "Admin already exists" });
    const hashed = await bcrypt.hash(password, 10);
    const admin = await Admin.create({
      email,
      password: hashed,
      role: role || "admin",
    });
    return res
      .status(201)
      .json({ message: "Admin created", adminId: admin._id });
  } catch (err) {
    if (err.code === 11000) {
      return res.status(400).json({ message: "Email already in use" });
    }
    res.status(500).json({ message: err.message });
  }
};

export const deleteAdmin = async (req, res) => {
  if (req.admin.role !== "master") {
    return res
      .status(403)
      .json({ message: "Forbidden: Only master admin can delete admins" });
  }
  const { id } = req.params;
  try {
    if (id === req.admin._id.toString()) {
      return res
        .status(400)
        .json({ message: "Master admin cannot delete themselves" });
    }
    await Admin.findByIdAndDelete(id);
    res.json({ message: "Admin deleted" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

export const listAdmins = async (req, res) => {
  if (req.admin.role !== "master") {
    return res
      .status(403)
      .json({ message: "Forbidden: Only master admin can view admins" });
  }
  try {
    // Exclude the master admin from the list optionally or show all except some logic
    const admins = await Admin.find({ _id: { $ne: req.admin._id } }).select(
      "-password"
    );
    res.json(admins);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
