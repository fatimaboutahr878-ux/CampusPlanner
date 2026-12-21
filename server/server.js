const express = require("express");
const cors = require("cors");
const app = express();
app.use(cors());
app.use(express.json());

let taches = [
  {
    id: "1",
    titre: "TP React Native",
    module: "Dev Mobile",
    dateLimite: "2026-12-22",
    priorite: "haute",
    termine: false,
  },
  {
    id: "2",
    titre: "Réviser DevOps",
    module: "DevOps",
    dateLimite: "2026-12-23",
    priorite: "moyenne",
    termine: true,
  },
  // ... kamel les 8 hna
];

app.get("/taches", (req, res) => res.json(taches));

app.post("/taches", (req, res) => {
  const { titre, module, dateLimite } = req.body;
  if (!titre || !module)
    return res.status(400).json({ erreur: "Titre et module obligatoires" });
  if (isNaN(Date.parse(dateLimite)))
    return res.status(400).json({ erreur: "Date invalide" });
  const nouvelle = { id: Date.now().toString(), ...req.body };
  taches.push(nouvelle);
  res.status(201).json(nouvelle);
});

app.listen(3000, () => console.log("Serveur sur http://localhost:3000"));
