import axios from "axios";

const SID = "atullyum1";
const API_KEY = "d54a45a3a66daf633dd8464331f27dcbd950e83332530939";
const API_TOKEN = "f53e4e1e4afa704507bc70eb351a4238743d4c4aed105a34";
const mongo_api_key= "mongodb+srv://atullyum:atul@276001@cluster0.sfyuwh6.mongodb.net/?appName=Cluster0";

const response = await axios.get(
  `https://api.exotel.com/v1/Accounts/${SID}/Calls.json`,
  {
    auth: {
      username: API_KEY,
      password: API_TOKEN
    }
  }
);

// Extract caller numbers
const callers = response.data.Calls.map(call => ({
  from: call.From,
  to: call.To,
  time: call.StartTime,
  status: call.Status
}));

console.log(callers);
