const express = require("express");
const connectDB = require("./config/db");
const User = require("./models/userSchema");  

require("dotenv").config();

const app = express();
app.use(express.json());

connectDB();  

app.get("/", (req, res) => {
  res.send("API is running...");
});

//  create route
app.post("/create", async (req, res) => {
  try {
    const { name, email, password } = req.body;

    let existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(400).json({ message: "User already exists" });
    }

    const user = await User.create({
      name,
      email,
      password
    });

    res.status(201).json({
      success: true,
      message: "User created successfully",
      user
    });

  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.listen(process.env.PORT, () => {
  console.log("Server running on", process.env.PORT);
});

