const express = require("express");
const app = express();
const PORT = 3000;

app.get("/", (req, res) => res.send("Backend running and GitHub push successful"));

app.get("/about", (req, res) => {
  res.send("Name: YOUR_NAME | Enrollment: YOUR_ENROLLMENT | Section: YOUR_SECTION");
});

app.get("/health", (req, res) => res.json({ status: "ok" }));

app.listen(PORT, () => console.log(`Server running at http://localhost:${PORT}`));
