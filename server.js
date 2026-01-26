const express = require("express");
const cors = require("cors");
const path = require("path");

const produtosRoutes = require("./routes/produtos");

const app = express();

app.use(cors());
app.use(express.json());

/* SERVIR IMAGENS */
app.use("/imagens", express.static(path.join(__dirname, "imagens")));

/* ROTAS */
app.use("/produtos", produtosRoutes);

const PORT = process.env.PORT || 3001;
app.listen(PORT, () => {
  console.log("Servidor rodando na porta " + PORT);
});
