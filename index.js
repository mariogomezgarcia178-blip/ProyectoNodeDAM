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
app.get("/consejos", (req, res) => {
  res.json([
    "No compartas tus contraseñas",
    "No abras enlaces sospechosos",
    "Comprueba quién envía los mensajes",
  ]);
});
app.get("/usuarios", (req, res) => {
  res.json([
    { id: 1, nombre: "Ana", nivel: 1 },
    { id: 2, nombre: "Pedro", nivel: 2 },
    { id: 3, nombre: "Maria", nivel: 3 },
  ]);
});
app.get("/niveles", (req, res) => {
  res.json([
    { id: 1, titulo: "SMS fraudulentos", dificultad: "Facil" },
    { id: 2, titulo: "Correos falsos", dificultad: "Media" },
    { id: 3, titulo: "Suplantacion de identidad", dificultad: "Dificil" },
  ]);
});
app.get("/estado", (req, res) => {
  res.json({
    proyecto: "CyberQuest",
    version: "1.0",
    servidor: "Activo",
  });
});
app.listen(puerto, () => {
  console.log("Servidor funcionando en el puerto " + puerto);
});
