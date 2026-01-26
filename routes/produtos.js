const express = require("express");
const router = express.Router();
const sql = require("mssql");

/* MOCK PARA PRODUÇÃO (Render) */
const MOCK_PRODUTOS = [
  {
    id: 1,
    nome: "Sandália Infantil Cartago",
    descricao: "Confortável para o dia a dia.",
    preco: 52,
    imagem: "https://encantokids-backend.onrender.com/imagens/sandalia-cartago.jpg",
  },
  {
    id: 2,
    nome: "Sandália Ipanema Baby",
    descricao: "Leve e delicada.",
    preco: 40,
    imagem: "https://encantokids-backend.onrender.com/imagens/ipanema-baby.jpg",
  },
  {
    id: 3,
    nome: "Sandália Jurassic World",
    descricao: "Ideal para aventuras.",
    preco: 58,
    imagem:
      "https://encantokids-backend.onrender.com/imagens/sandalia-jurassic-world-flip.jpg",
  },
];

/* =========================
   LISTA DE PRODUTOS
========================= */
router.get("/", async (req, res) => {
  if (process.env.NODE_ENV === "production") {
    return res.json(MOCK_PRODUTOS);
  }

  try {
    const result = await sql.query("SELECT * FROM produtos");
    res.json(result.recordset);
  } catch (err) {
    console.error(err);
    res.status(500).json({ erro: "Erro ao buscar produtos" });
  }
});

/* =========================
   PRODUTO POR ID
========================= */
router.get("/:id", async (req, res) => {
  const id = Number(req.params.id);

  if (process.env.NODE_ENV === "production") {
    const produto = MOCK_PRODUTOS.find((p) => p.id === id);

    if (!produto) {
      return res.status(404).json({ erro: "Produto não encontrado" });
    }

    return res.json(produto);
  }

  try {
    const result = await sql.query(
      `SELECT * FROM produtos WHERE id = ${id}`
    );

    if (result.recordset.length === 0) {
      return res.status(404).json({ erro: "Produto não encontrado" });
    }

    res.json(result.recordset[0]);
  } catch (err) {
    console.error(err);
    res.status(500).json({ erro: "Erro ao buscar produto" });
  }
});

module.exports = router;
