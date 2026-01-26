const express = require("express");
const cors = require("cors");
const path = require("path");

const authRoutes = require("./routes/auth");
const pedidosRoutes = require("./routes/pedidos");
const produtosRoutes = require("./routes/produtos");

const app = express();
const PORT = 3000;

/* Middlewares */
app.use(cors());
app.use(express.json());

/* Arquivos estáticos */
app.use("/imagens", express.static(path.join(__dirname, "imagens")));

/* Rotas */
app.use("/auth", authRoutes);
app.use("/produtos", produtosRoutes);
app.use("/pedidos", pedidosRoutes);

app.get("/", (req, res) => {
  res.send("API Encanto Kids rodando 🚀");
});

app.listen(PORT, () => {
  console.log(`🚀 Backend rodando em http://localhost:${PORT}`);
});
