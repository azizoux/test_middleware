import express from "express";
import jwt from "jsonwebtoken";
import "dotenv/config";
import { protect } from "./protect.js";

const app = express();
app.use(express.json());
const port = 3000;

app.get("/", (req, res) => {
  res.json({ message: "API Running..." });
});

// Point d'entrer pour generer un token
app.get("/generate-token/:id", (req, res) => {
  const { id } = req.params;
  const token = jwt.sign({ id: Number(id) }, process.env.SECRET_KEY, {
    expiresIn: "1h",
  });
  res.json({ success: true, token: token });
});

// Point d'entrer pour afficher une info proteger
app.post("/get-message", protect, (req, res) => {
  res.json({ success: true, message: "Message bien recu " });
});

app.listen(port, () => {
  console.log("Server running...");
});
