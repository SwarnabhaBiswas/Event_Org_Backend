#!/usr/bin/env node
import dotenv from "dotenv";
import mongoose from "mongoose";
import bcrypt from "bcryptjs";
import readline from "readline";

dotenv.config();
const MONGO_URI = process.env.MONGO_URI || "mongodb://127.0.0.1:27017/mern-ticket";

function ask(q) {
  return new Promise((resolve) => {
    const rl = readline.createInterface({ input: process.stdin, output: process.stdout });
    rl.question(q, (ans) => { rl.close(); resolve(ans.trim()); });
  });
}

async function main() {
  let [,, emailArg, passwordArg] = process.argv;
  let email = emailArg || await ask("Admin email: ");
  let password = passwordArg || await ask("Admin password: ");

  if (!email || !password) {
    console.error("Email and password required. Usage: node create-admin.js email pass");
    process.exit(1);
  }

  await mongoose.connect(MONGO_URI);
  const AdminSchema = new mongoose.Schema({ email: { type: String, unique: true }, password: String });
  const Admin = mongoose.models.Admin || mongoose.model("Admin", AdminSchema);

  const existing = await Admin.findOne({ email });
  if (existing) {
    console.log("Admin already exists:", existing._id.toString());
    await mongoose.disconnect();
    return;
  }

  const hashed = await bcrypt.hash(password, 10);
  const admin = await Admin.create({ email, password: hashed });
  console.log("✅ Admin created:", admin._id.toString(), admin.email);
  await mongoose.disconnect();
}

main().catch(async (e) => { console.error(e); process.exit(1); });
