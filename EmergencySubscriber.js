import mongoose from "mongoose";

const emergencySchema = new mongoose.Schema({
  phone: { type: String, unique: true },
  status: { type: String, default: "subscribed" },
  firstSeen: { type: Date, default: Date.now },
  lastSeen: { type: Date, default: Date.now }
});

const EmergencySubscriber = mongoose.model(
  "EmergencySubscriber",
  emergencySchema
);

export default EmergencySubscriber;
