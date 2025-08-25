import express from "express";
import {
  getTickets,
  getTicketById,
  addTicket,
  updateTicket,
  deleteTicket,
  validateTicket,
  confirmAttendance,
  markAbsent
} from "../controllers/ticketController.js";
import protect from "../middleware/authMiddleware.js";

const router = express.Router();

router.get("/:id", protect, getTickets); // eventId
router.get("/item/:id", protect, getTicketById);
router.post("/", protect, addTicket);
router.put("/:id", protect, updateTicket);
router.delete("/:id", protect, deleteTicket);
router.post("/validate", protect, validateTicket);
router.post("/confirm/:id", protect, confirmAttendance);
router.put('/absent/:id', protect, markAbsent);


export default router;
