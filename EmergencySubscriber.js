const mongoose = require("mongoose");

const emergencySubscriberSchema = new mongoose.Schema({
  phone: { type: String, required: true, unique: true },
  location: { type: String },          // optional (area/city)
  status: { type: String, default: "subscribed" },
  firstSeen: { type: Date, default: Date.now },
  lastSeen: { type: Date, default: Date.now }
});

module.exports = mongoose.model(
  "EmergencySubscriber",
  emergencySubscriberSchema
);
