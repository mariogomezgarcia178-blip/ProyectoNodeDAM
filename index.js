const express = require("express");
const app = express();

const puerto = 3000;

app.get("/", (req, res) => {
  res.send(
    "<h1>Bienvenido a mi proyecto DAM</h1><p>Mi primera aplicacion web con Node.js y Express.</p>",
  );
});
app.get("/info", (req, res) => {
  res.send(
    "<h1>Informacion del proyecto</h1><p>Proyecto realizado por Mario Gomez, estudiante de DAM.</p>",
  );
});
app.get("/contacto", (req, res) => {
  res.send("<h1>Contacto</h1><p>Gracias por visitar mi proyecto.</p>");
});
app.get("/estafas", (req, res) => {
  res.json([
    "SMS bancario falso",
    "Phishing por correo electrónico",
    "Premios fraudulentos",
  ]);
});
app.listen(puerto, () => {
  console.log("Servidor funcionando en el puerto " + puerto);
});
