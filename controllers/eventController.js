import Event from "../models/Event.js";
import Ticket from "../models/Ticket.js";

export const getEvents = async (_req, res) => {
  const events = await Event.find().sort({ createdAt: -1 });
  res.json(events);
};

export const createEvent = async (req, res) => {
  const { name, date, description } = req.body;
  if (!name) return res.status(400).json({ message: "Name is required" });
  const event = await Event.create({ name, date, description });
  res.status(201).json(event);
};

export const getEventById = async (req, res) => {
  const e = await Event.findById(req.params.id);
  if (!e) return res.status(404).json({ message: "Event not found" });
  res.json(e);
};

export const getEventStats = async (req, res) => {
  const { id } = req.params;
  const totalTickets = await Ticket.countDocuments({ eventId: id });
  const paid = await Ticket.countDocuments({ eventId: id, status: "paid" });
  const unpaid = await Ticket.countDocuments({ eventId: id, status: "unpaid" });
  const scanned = await Ticket.countDocuments({ eventId: id, scanned: true });
  res.json({ totalTickets, paid, unpaid, scanned });
};
