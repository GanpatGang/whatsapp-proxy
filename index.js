const express = require("express");
const axios = require("axios");
const bodyParser = require("body-parser");

const app = express();
app.use(bodyParser.json());

// 🔥 PUT YOUR ACCESS TOKEN HERE
const ACCESS_TOKEN = "PASTE_YOUR_FULL_TOKEN_HERE";

// 🔥 SMARTFLO API
const URL = "https://api-smartflo.tatatelebusiness.com/v1/whatsapp/message";

// 🚀 ROUTE
app.post("/send", async (req, res) => {
  try {
    const response = await axios.post(URL, req.body, {
      headers: {
        Authorization: `Bearer ${ACCESS_TOKEN}`,
        "Content-Type": "application/json"
      }
    });

    res.json(response.data);

  } catch (err) {
    console.log(err.message);
    res.status(500).json({
      error: err.message,
      details: err.response?.data
    });
  }
});

// PORT
const PORT = process.env.PORT || 10000;
app.listen(PORT, () => console.log("Server running..."));
