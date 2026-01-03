// server/index.js
const express = require("express");
const app = express();
app.use(express.json());

app.post("/api/soil-data", (req, res) => {
  const m = Number(req.body?.moisture);
  if (req.body?.moisture === undefined || Number.isNaN(m)) {
    return res.status(400).json({ message: "Moisture value (number) is required" });
  }
  const condition = m < 300 ? "Dry" : m <= 600 ? "Optimal" : "Excess";
  res.json({
    moisture: m,
    condition,
    issueType: "Soil Moisture",
    expert: "Soil Expert",
    message: "Soil issue analyzed. Connecting to soil expert."
  });
});

app.listen(5000, () => console.log("API server listening on http://localhost:5000"));

