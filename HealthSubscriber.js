import mongoose from "mongoose";

const healthSchema = new mongoose.Schema({
  phone: { type: String, unique: true },
  status: { type: String, default: "subscribed" },
  firstSeen: { type: Date, default: Date.now },
  lastSeen: { type: Date, default: Date.now }
});

const HealthSubscriber = mongoose.model(
  "HealthSubscriber",
  healthSchema
);

export default HealthSubscriber;
