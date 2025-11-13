// server.js
const express = require("express");
const bodyParser = require("body-parser");
const cors = require("cors");
const fs = require("fs");
const path = require("path");

const app = express();
app.use(cors());
app.use(bodyParser.json());

// ✅ Serve frontend files from "public" folder
app.use(express.static(path.join(__dirname, "public")));

const dataDir = path.join(__dirname, "data");

// ✅ Get Skills
app.get("/api/skills", (req, res) => {
  fs.readFile(path.join(dataDir, "skills.json"), "utf8", (err, data) => {
    if (err) return res.status(500).json({ error: "Skills not found" });
    res.json(JSON.parse(data));
  });
});

// ✅ Get Schemes
app.get("/api/schemes", (req, res) => {
  fs.readFile(path.join(dataDir, "schemes.json"), "utf8", (err, data) => {
    if (err) return res.status(500).json({ error: "Schemes not found" });
    res.json(JSON.parse(data));
  });
});

// ✅ Get Business Ideas
app.get("/api/ideas", (req, res) => {
  fs.readFile(path.join(dataDir, "business.json"), "utf8", (err, data) => {
    if (err) return res.status(500).json({ error: "Ideas not found" });
    res.json(JSON.parse(data));
  });
});

// ✅ Save Contact Form Data
app.post("/api/contact", (req, res) => {
  const { name, email, message } = req.body;
  const filePath = path.join(dataDir, "contacts.json");
  const newEntry = { name, email, message, date: new Date().toLocaleString() };

  fs.readFile(filePath, "utf8", (err, data) => {
    let contacts = [];
    if (!err && data) contacts = JSON.parse(data);
    contacts.push(newEntry);
    fs.writeFile(filePath, JSON.stringify(contacts, null, 2), (err) => {
      if (err) {
        return res.status(500).json({ error: "Error saving data" });
      }
      res.json({ success: true, message: "Message saved successfully!" });
    });
  });
});

// ✅ Handle unknown routes (send index.html)
app.use((req, res) => {
  res.sendFile(path.join(__dirname, "public", "index.html"));
});


// ✅ Start Server
const PORT = 5000;
app.listen(PORT, () => {
  console.log(`🚀 Server running at http://localhost:${PORT}`);
});
