const express = require("express");
const path = require("path");

const app = express();
const pages = path.join(__dirname, "pages");

app.get("/", (req, res) => res.sendFile(path.join(pages, "home.html")));
app.get("/about", (req, res) => res.sendFile(path.join(pages, "about.html")));
app.get("/contact", (req, res) => res.sendFile(path.join(pages, "contact.html")));

app.use((req, res) => res.status(404).send("Page not found"));

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Express server running at http://localhost:${PORT}`));
