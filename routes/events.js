import express from "express";
import { getEvents, createEvent, getEventById, getEventStats } from "../controllers/eventController.js";
import protect from "../middleware/authMiddleware.js";

const router = express.Router();

router.get("/", protect, getEvents);
router.post("/", protect, createEvent);
router.get("/:id", protect, getEventById);
router.get("/:id/stats", protect, getEventStats);

export default router;
