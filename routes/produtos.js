const express = require("express");
const router = express.Router();
const sql = require("mssql");

/* MOCK PARA PRODUÇÃO */
const MOCK_PRODUTOS = [
  {
    id: 1,
    nome: "Sandália Infantil Cartago",
    descricao: "Confortável para o dia a dia.",
    preco: 52,
    imagem:
      "https://encantokids-backend.onrender.com/imagens/sandalia-cartago.jpg",
  },
  {
    id: 2,
    nome: "Sandália Ipanema Baby",
    descricao: "Leve e delicada.",
    preco: 40,
    imagem:
      "https://encantokids-backend.onrender.com/imagens/ipanema-baby.jpg",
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

router.get("/", async (req, res) => {
  /* 👉 SE ESTIVER EM PRODUÇÃO (Render) */
  if (process.env.NODE_ENV === "production") {
    return res.json(MOCK_PRODUTOS);
  }

  /* 👉 SE ESTIVER LOCAL */
  try {
    const result = await sql.query("SELECT * FROM produtos");
    res.json(result.recordset);
  } catch (err) {
    console.error(err);
    res.status(500).json({ erro: "Erro ao buscar produtos" });
  }
});

module.exports = router;
