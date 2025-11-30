const express = require("express");
const mongoose = require("mongoose");
const bodyParser = require("body-parser");

const app = express();
const PORT = 3000;

// MongoDB connection
mongoose
  .connect("mongodb://mongo_db:27017/dbname")
  .then(() => console.log("MongoDB connected"))
  .catch((err) => console.log(err));

const userSchema = new mongoose.Schema({
  name: String,
  email: String,
});

const User = mongoose.model("User", userSchema);

// Middleware
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));

// Routes
app.get("/", async (req, res) => {
  const users = await User.find();
  res.json(users);
});

app.post("/register", async (req, res) => {
  const { name, email } = req.body;
  if (name && email) {
    const newUser = await User.create({ name, email });
    return res.status(201).json(newUser);
  }
  res.status(400).json({ error: "Name and email are required" });
});

// Start server
app.listen(PORT, "0.0.0.0", () =>
  console.log(`Server running on port ${PORT}`)
);
