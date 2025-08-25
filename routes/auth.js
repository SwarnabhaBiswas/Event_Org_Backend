import express from "express";
import { loginAdmin, createAdmin, deleteAdmin, listAdmins } from "../controllers/authController.js";
import protect from "../middleware/authMiddleware.js";

const router = express.Router();

router.post("/login", loginAdmin);
router.post("/signup", protect, createAdmin);
router.delete("/delete/:id", protect, deleteAdmin);
router.get("/list", protect, listAdmins);  // New route

export default router;
