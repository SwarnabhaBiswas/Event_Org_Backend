import mongoose from "mongoose";

const TicketSchema = new mongoose.Schema({
  eventId: { type: mongoose.Schema.Types.ObjectId, ref: "Event", required: true },
  name:   { type: String, required: true },
  email:  { type: String, required: true },
  phone:  { type: String, required: true },
  ticketType: { type: String, default: "Standard" },
  amount: { type: Number, default: 0 },
  status: { type: String, enum: ["paid","unpaid"], default: "unpaid" },
  scanned: { type: Boolean, default: false }
}, { timestamps: true });

export default mongoose.model("Ticket", TicketSchema);
