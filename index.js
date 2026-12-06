const express = require("express");
const app = express();

const puerto = 3000;

app.get("/", (req, res) => {
  res.send(
    "<h1>Bienvenido a mi proyecto DAM</h1><p>Mi primera aplicacion web con Node.js y Express.</p>",
  );
});

app.listen(puerto, () => {
  console.log("Servidor funcionando en el puerto " + puerto);
});
