import mongoose from "mongoose";

const AdminSchema = new mongoose.Schema({
  email: { type: String, required: true, unique: true },
  password: { type: String, required: true },
  role: { type: String, enum: ['master', 'admin'], default: 'admin' }
}, { timestamps: true });

export default mongoose.model("Admin", AdminSchema);
