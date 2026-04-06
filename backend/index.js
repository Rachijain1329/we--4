const express = require("express");
const axios = require("axios");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

// Test route
app.get("/", (req, res) => {
  res.send("Backend Running 🚀");
});

// Connect to AI model
app.post("/predict", async (req, res) => {
  const { ticker } = req.body;

  try {
    const response = await axios.post("http://127.0.0.1:8000/predict", {
      ticker: ticker,
    });

    res.json(response.data);
  } catch (error) {
    res.status(500).send("Error connecting to AI");
  }
});

app.listen(5000, () => {
  console.log("Backend running on http://localhost:5000")
});