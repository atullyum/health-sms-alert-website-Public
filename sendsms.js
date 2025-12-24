import axios from "axios";

export async function sendSms(to, message) {
  try {
    await axios.post(
      `https://api.exotel.com/v1/Accounts/${process.env.EXOTEL_SID}/Sms/send.json`,
      new URLSearchParams({
        From: process.env.EXOTEL_SENDER_ID,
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
