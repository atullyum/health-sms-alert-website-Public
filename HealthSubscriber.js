const mongoose = require("mongoose");

const healthSubscriberSchema = new mongoose.Schema({
  phone: { type: String, required: true, unique: true },
  interest: { type: String },          // diet / protein / general health
  status: { type: String, default: "subscribed" },
  firstSeen: { type: Date, default: Date.now },
  lastSeen: { type: Date, default: Date.now }
});

module.exports = mongoose.model(
  "HealthSubscriber",
  healthSubscriberSchema
);
