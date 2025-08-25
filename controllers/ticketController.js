import Ticket from "../models/Ticket.js";


export const getTickets = async (req, res) => {
  try {
    const { id } = req.params; 
    const { status, q, sort } = req.query;

    const query = { eventId: id };

    if (status === "scanned") query.scanned = true;
    if (status === "paid") query.status = "paid";
    if (status === "unpaid") query.status = "unpaid";

    if (q) {
      query.$or = [
        { email: new RegExp(q, "i") },
        { phone: new RegExp(q, "i") }
      ];
    }

    let cursor = Ticket.find(query);

    if (sort === "name") cursor = cursor.sort({ name: 1 });
    if (sort === "amount") cursor = cursor.sort({ amount: 1 });

    cursor = cursor.collation({ locale: "en", strength: 1 });

    const tickets = await cursor.exec();
    res.json(tickets);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};


export const getTicketById = async (req, res) => {
  const t = await Ticket.findById(req.params.id);
  if (!t) return res.status(404).json({ message: "Ticket not found" });
  res.json(t);
};

export const addTicket = async (req, res) => {
  const { eventId, name, email, phone, ticketType, amount, status } = req.body;
  if (!eventId || !name || !email || !phone)
    return res.status(400).json({ message: "Missing required fields" });
  const t = await Ticket.create({ eventId, name, email, phone, ticketType, amount, status });
  res.status(201).json(t);
};

export const updateTicket = async (req, res) => {
  const t = await Ticket.findByIdAndUpdate(req.params.id, req.body, { new: true });
  if (!t) return res.status(404).json({ message: "Ticket not found" });
  res.json(t);
};

export const deleteTicket = async (req, res) => {
  const t = await Ticket.findByIdAndDelete(req.params.id);
  if (!t) return res.status(404).json({ message: "Ticket not found" });
  res.json({ message: "Ticket deleted" });
};

export const validateTicket = async (req, res) => {
  const { ticketId } = req.body;
  const t = await Ticket.findById(ticketId);
  if (!t) return res.status(404).json({ message: "Invalid ticket ID" });
  if (t.scanned) return res.status(400).json({ message: "Already scanned" });
  res.json({ message: "Ticket valid, confirm attendance" });
};

export const confirmAttendance = async (req, res) => {
  const t = await Ticket.findById(req.params.id);
  if (!t) return res.status(404).json({ message: "Ticket not found" });
  
  if (t.status === "unpaid") {
    return res.status(400).json({ message: "Ticket not paid yet, cannot mark attendance." });
  }
  
  if (t.scanned) {
    return res.status(400).json({ message: "Ticket already marked as present." });
  }
  
  t.scanned = true;
  await t.save();
  
  res.json({ message: `${t.name} marked as present` });
};

export const markAbsent = async (req, res) => {
  const t = await Ticket.findById(req.params.id);
  if (!t) return res.status(404).json({ message: "Ticket not found" });

  if (!t.scanned) {
    return res.status(400).json({ message: "Ticket is already marked absent" });
  }

  t.scanned = false;
  await t.save();
  res.json({ message: `${t.name} marked as absent` });
};


