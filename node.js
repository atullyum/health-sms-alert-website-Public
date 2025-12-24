import "dotenv/config";
import axios from "axios";
import mongoose from "mongoose";

import EmergencySubscriber from "./EmergencySubscriber.js";
import HealthSubscriber from "./HealthSubscriber.js";

/* ----------------- MongoDB ----------------- */
await mongoose.connect(process.env.MONGO_URI);
console.log("✅ MongoDB Atlas connected");

/* ----------------- Exotel Calls API ----------------- */
async function fetchCalls() {
  const response = await axios.get(
    `https://api.exotel.com/v1/Accounts/${process.env.EXOTEL_SID}/Calls.json`,
    {
      auth: {
        username: process.env.EXOTEL_API_KEY,
        password: process.env.EXOTEL_API_TOKEN
      }
    }
  );

  return response.data.Calls;
}

/* ----------------- Save Calls to MongoDB ----------------- */
async function saveCallsToDB() {
  const calls = await fetchCalls();

  for (const call of calls) {
    const phone = call.From;
    if (!phone) continue;

    await EmergencySubscriber.findOneAndUpdate(
      { phone },
      {
        phone,
        lastSeen: new Date(call.StartTime)
      },
      { upsert: true }
    );

    console.log("📦 Saved:", phone);
  }

  console.log("✅ All calls saved to MongoDB Atlas");
  process.exit(0);
}

saveCallsToDB();
