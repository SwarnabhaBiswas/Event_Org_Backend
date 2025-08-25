import express from "express";
import { loginAdmin, createAdmin } from "../controllers/authController.js";
import protect from "../middleware/authMiddleware.js";

const router = express.Router();

router.post("/login", loginAdmin);
router.post("/signup", protect, createAdmin);

export default router;
