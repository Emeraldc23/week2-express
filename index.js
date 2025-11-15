require("dotenv").config();
const express = require("express");
const app = express();
const PORT = process.env.PORT;

app.use(express.json());

app.use((req, res, next) => {
  console.log(`${req.method},  ${JSON.stringify(req.body)} - ${new Date()}`);
  next();
});

app.get("/user/:id", (req, res) => {
  const id = req.params.id;
  console.log(`User ${id} profile`);
  res.send(`User ${id} profile`);
});

app.post("/profile", (req, res) => {
  if (!req.body) {
    return res.status(400).json({ error: "No JSON body sent" });
  }

  const { name, email } = req.body || {};

  if (!name || !email) {
    return res.status(400).json({ error: "Missing Field" });
  }

  console.log(`Hello ${name}`);

  res.status(201).json({ message: `Registered ${name} (${email})` });
});

app.get("/", (req, res) => {
  res.send("My Week 2 API!!");
});

app.listen(PORT, () => {
  console.log(` localhost:${PORT}`);
});
