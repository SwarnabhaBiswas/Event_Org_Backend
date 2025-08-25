import mongoose from "mongoose";

const EventSchema = new mongoose.Schema({
  name: { type: String, required: true },
  date: { type: Date },
  description: { type: String }
}, { timestamps: true });

export default mongoose.model("Event", EventSchema);
