import "dotenv/config";
import axios from "axios";
import mongoose from "mongoose";

import EmergencySubscriber from "./EmergencySubscriber.js";
import HealthSubscriber from "./HealthSubscriber.js";

/* ----------------- MongoDB ----------------- */
await mongoose.connect(process.env.MONGO_URI);
console.log("✅ MongoDB connected");

/* ----------------- SMS Sender ----------------- */
async function sendSms(to, message) {
  try {
    await axios.post(
      `https://api.exotel.com/v1/Accounts/${process.env.EXOTEL_SID}/Sms/send.json`,
      new URLSearchParams({
        From: process.env.EXOTEL_SENDER_ID, // your approved sender ID
        To: to,
        Body: message
      }),
      {
        auth: {
          username: process.env.EXOTEL_API_KEY,
          password: process.env.EXOTEL_API_TOKEN
        }
      }
    );

    console.log("📨 SMS sent to:", to);
  } catch (err) {
    console.error("❌ SMS failed for:", to);
  }
}

/* ----------------- Messages ----------------- */
const EMERGENCY_MSG =
  "🚨 EMERGENCY ALERT: Bird flu reported in your area. Avoid poultry & eggs.";

const HEALTH_MSG =
  "❤️ HEALTH TIP: Make sure your diet has enough protein. Stay healthy.";

/* ----------------- Send Logic ----------------- */
async function sendEmergencyAlerts() {
  const users = await EmergencySubscriber.find({ status: "subscribed" });

  for (const user of users) {
    await sendSms(user.phone, EMERGENCY_MSG);
  }

  console.log("✅ Emergency SMS sent");
}

async function sendHealthAlerts() {
  const users = await HealthSubscriber.find({ status: "subscribed" });

  for (const user of users) {
    await sendSms(user.phone, HEALTH_MSG);
  }

  console.log("✅ Health SMS sent");
}

/* ----------------- Run ----------------- */
await sendEmergencyAlerts();
// await sendHealthAlerts();

process.exit(0);
