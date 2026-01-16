const express = require("express");
const router = express.Router();
const sql = require("mssql");

/* LISTAR PRODUTOS */
router.get("/", async (req, res) => {
  try {
    const pool = await sql.connect();
    const result = await pool.request().query("SELECT * FROM produtos");
    res.json(result.recordset);
  } catch (err) {
    res.status(500).json({ erro: "Erro ao buscar produtos" });
  }
});

/* CADASTRAR PRODUTO */
router.post("/", async (req, res) => {
  const { nome, descricao, preco, imagem } = req.body;

  if (!nome || !preco || !imagem) {
    return res.status(400).json({ erro: "Dados obrigatórios faltando" });
  }

  try {
    const pool = await sql.connect();

    await pool
      .request()
      .input("nome", sql.VarChar, nome)
      .input("descricao", sql.VarChar, descricao || "")
      .input("preco", sql.Decimal(10, 2), preco)
      .input("imagem", sql.VarChar, imagem)
      .query(`
        INSERT INTO produtos (nome, descricao, preco, imagem)
        VALUES (@nome, @descricao, @preco, @imagem)
      `);

    res.json({ sucesso: true });
  } catch (err) {
    console.error(err);
    res.status(500).json({ erro: "Erro ao cadastrar produto" });
  }
});

/* EXCLUIR PRODUTO */
router.delete("/:id", async (req, res) => {
  const { id } = req.params;

  try {
    const pool = await sql.connect();

    await pool
      .request()
      .input("id", sql.Int, id)
      .query("DELETE FROM produtos WHERE id = @id");

    res.json({ sucesso: true });
  } catch (err) {
    console.error(err);
    res.status(500).json({ erro: "Erro ao excluir produto" });
  }
});

/* EDITAR PRODUTO */
router.put("/:id", async (req, res) => {
  const { id } = req.params;
  const { nome, descricao, preco, imagem } = req.body;

  try {
    const pool = await sql.connect();

    await pool
      .request()
      .input("id", sql.Int, id)
      .input("nome", sql.VarChar, nome)
      .input("descricao", sql.VarChar, descricao)
      .input("preco", sql.Decimal(10, 2), preco)
      .input("imagem", sql.VarChar, imagem)
      .query(`
        UPDATE produtos
        SET nome = @nome,
            descricao = @descricao,
            preco = @preco,
            imagem = @imagem
        WHERE id = @id
      `);

    res.json({ sucesso: true });
  } catch (err) {
    console.error(err);
    res.status(500).json({ erro: "Erro ao editar produto" });
  }
});

module.exports = router;
