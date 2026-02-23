const express = require("express");
const app = express();
app.use(express.json());

let loggedInUser = null;

app.post("/login", (req, res) => {
  const { role } = req.body;

  if (role !== "admin" && role !== "client") {
    return res.status(400).json({ message: "Invalid Role" });
  }

  loggedInUser = role;
  res.json({ message: `${role} LoggedIn` });
});

function authMiddleware(req, res, next) {
  if (!loggedInUser) {
    return res.status(401).json({ message: "Please Login" });
  }
  next();
}

app.get("/dashboard", authMiddleware, (req, res) => {
  if (loggedInUser === "admin") {
    res.json({ message: "Welcome Admin" });
  } else {
    res.json({ message: "Welcome Client" });
  }
});

app.get("/logout", (req, res) => {
  loggedInUser = null;
  res.json({ message: "Logged Out" });
});

app.listen(3000);