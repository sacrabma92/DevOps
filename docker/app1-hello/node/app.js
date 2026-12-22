const express = require("express");
const app = express();
const PORT = process.env.PORT || 3000;
const ENV = process.env.ENV_VALUE || "No env set";
const HOSTNAME = process.env.HOSTNAME || require('os').hostname();

app.get("/", (req, res) => {
  res.json({
    message: "Hola desde la App de: (Node)",
    env: ENV,
    container: HOSTNAME
  });
});

app.listen(PORT, () => console.log(`Node Hello listening on ${PORT}`));
