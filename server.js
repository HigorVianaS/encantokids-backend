const express = require("express");
const cors = require("cors");
const sql = require("mssql");
const path = require("path");

const authRoutes = require("./routes/auth");
const pedidosRoutes = require("./routes/pedidos");
const produtosRoutes = require("./routes/produtos");

const app = express();
const PORT = process.env.PORT || 3000;

/* Middlewares */
app.use(cors());
app.use(express.json());

/* Arquivos estáticos (imagens) */
app.use("/imagens", express.static(path.join(__dirname, "imagens")));

/* Configuração SQL Server */
const dbConfig = {
  user: "sa",
  password: "Enc@ntoKids2026#@!",
  server: "localhost",
  database: "encantokids",
  options: {
    encrypt: false,
    trustServerCertificate: true
  }
};

/* Conexão com o banco */
const dbConfig = {
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    server: process.env.DB_SERVER,
    database: process.env.DB_NAME,
    options: {
        encrypt: false,
        trustServerCertificate: true
    }
};
/* Rotas */
app.use("/auth", authRoutes);
app.use("/produtos", produtosRoutes);
app.use("/pedidos", pedidosRoutes);

/* Rota teste */
app.get("/", (req, res) => {
  res.send("API Encanto Kids rodando 🚀");
});

/* Start servidor */
app.listen(PORT, () => {
  console.log(`🚀 Backend rodando em http://localhost:${PORT}`);
});
