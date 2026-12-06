const express = require("express");
const app = express();

const puerto = 3000;

app.get("/", (req, res) => {
  res.send("Hola mundo, mi primer servidor con Express");
});

app.listen(puerto, () => {
  console.log("Servidor funcionando en el puerto " + puerto);
});
