import express, { json } from "express";
const app = express();
const port = 3000;

app.use(json());
const Frases = [
  {
    autor: "Jane Austen",
    frase: "No existen las distancias cuando se tiene un motivo.",
  },
];

app.get("/random/quotes", (req, res) => {
  res.json(Frases);
});

app.get("/random/quotes/random", (req, res) => {
  const indise = Math.floor(Math.random() * Frases.length);

  const frase = Frases[indise];

  res.json({ "frase random del dia": frase });
});

app.post("/random/quotes", (req, res) => {
  const { frase, autor } = req.body;

  Frases.push({ autor, frase });

  res.json({ mensaje: "Tu frase fue creada con exito", frase });
});

app.get("/", (req, res) => {
  res.json({
    endpoints: {
      "GET /random/quotes": "Obtener todas las frases",
      "GET /random/quotes/random": "Obtener una frase random",
      "POST /random/quotes": "Crear una nueva frase",
    },
  });
});

app.listen(port, () => {
  console.log(`servidor corriendo en http://localhost:${port}`);
});
