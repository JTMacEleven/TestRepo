const express = require("express");
const path = require("path");

const app = express();
const PORT = process.env.PORT || 3000;

app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));

app.use(express.static(path.join(__dirname, "public")));

app.get("/", (req, res) => {
  res.render("index", {
    title: "Welcome",
    message:
      "A minimal Express server with EJS views — tuned for clear typography, accessible controls, and a layout that stays sharp on phones and desktops.",
    stack: ["Express", "EJS", "Node"],
    nodeVersion: process.version.slice(1),
  });
});

app.listen(PORT, "0.0.0.0", () => {
  console.log(`Server listening on 0.0.0.0:${PORT}`);
});
