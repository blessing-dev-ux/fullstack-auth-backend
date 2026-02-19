const express = require("express");
const cors = require("cors");
const jwt = require("jsonwebtoken");
const db = require("./db");

const app = express();

app.use(cors());
app.use(express.json());


// ✅ PASTE LOGIN ROUTE HERE
app.post("/login", async (req, res) => {
  const { email, password } = req.body;

  if (email === "test@test.com" && password === "123456") {

    const token = jwt.sign(
      { email: email },
      "secretkey",
      { expiresIn: "1h" }
    );

    res.json({
      token: token,
      email: email
    });

  } else {
    res.status(401).json({ message: "Invalid credentials" });
  }
});


app.listen(5000, () => {
  console.log("Server running on port 5000");
});