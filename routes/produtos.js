const express = require("express");
const router = express.Router();
const sql = require("mssql");

/* MOCK DE PRODUTOS */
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
    imagem: "https://encantokids-backend.onrender.com/imagens/sandalia-jurassic-world-flip.jpg",
  },
];

/* LISTAR PRODUTOS */
router.get("/", async (req, res) => {
  try {
    const result = await sql.query("SELECT * FROM produtos");
    return res.json(result.recordset);
  } catch (err) {
    console.warn("Banco indisponível, usando MOCK");
    return res.json(MOCK_PRODUTOS);
  }
});

/* PRODUTO POR ID */
router.get("/:id", async (req, res) => {
  const { id } = req.params;

  try {
    const result = await sql.query(
      `SELECT * FROM produtos WHERE id = ${id}`
    );

    if (result.recordset.length === 0) {
      return res.status(404).json({ erro: "Produto não encontrado" });
    }

    return res.json(result.recordset[0]);
  } catch (err) {
    const produto = MOCK_PRODUTOS.find(p => p.id === Number(id));

    if (!produto) {
      return res.status(404).json({ erro: "Produto não encontrado" });
    }

    return res.json(produto);
  }
});

module.exports = router;
