const express = require("express");
const cors = require("cors");
const app = express();

app.use(cors());

app.get("/api/message", (req, res) => {
  res.json({
    status: "success",
    message: "Hello Sid/Sagar this from Backend Node JS!"
  });
});

const PORT = 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});