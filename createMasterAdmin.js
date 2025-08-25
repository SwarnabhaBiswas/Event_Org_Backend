import mongoose from "mongoose";
import bcrypt from "bcryptjs";
import dotenv from "dotenv";
import Admin from "./models/Admin.js";
import readline from "readline";

dotenv.config();

const MONGO_URI = process.env.MONGO_URI || "your_mongo_connection_string_here";

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
});

const question = (query, mask = false) => {
  if (!mask) {
    return new Promise((resolve) => rl.question(query, resolve));
  }
  return new Promise((resolve) => {
    const stdin = process.openStdin();
    process.stdin.on("data", (char) => {
      char = char + "";
      switch (char) {
        case "\n":
        case "\r":
        case "\u0004":
          stdin.pause();
          break;
        default:
          process.stdout.clearLine();
          process.stdout.cursorTo(0);
          process.stdout.write(query + Array(rl.line.length + 1).join("*"));
          break;
      }
    });
    rl.question(query, (value) => {
      rl.history = rl.history.slice(1);
      resolve(value);
    });
  });
};

const createMasterAdmin = async () => {
  try {
    await mongoose.connect(MONGO_URI, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });
    console.log("MongoDB connected");

    const existingMaster = await Admin.findOne({ role: "master" });
    if (existingMaster) {
      console.log("Master admin already exists:", existingMaster.email);
      process.exit(0);
    }

    const email = await question("Enter master admin email: ");
    const password = await question("Enter master admin password: ", true);

    const hashedPassword = await bcrypt.hash(password, 10);
    const masterAdmin = new Admin({
      email,
      password: hashedPassword,
      role: "master",
    });

    await masterAdmin.save();
    console.log("\nMaster admin created with email:", email);
    process.exit(0);
  } catch (err) {
    console.error("Error creating master admin:", err);
    process.exit(1);
  }
};

createMasterAdmin();
