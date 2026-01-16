const express = require("express");
const router = express.Router();
const sql = require("mssql");

/* =========================
   LOGIN
========================= */
router.post("/login", async (req, res) => {
  const { email, senha } = req.body;

  if (!email || !senha) {
    return res.status(400).json({ erro: "Email e senha são obrigatórios" });
  }

  try {
    const pool = await sql.connect();

    const result = await pool
      .request()
      .input("email", sql.VarChar, email)
      .input("senha", sql.VarChar, senha)
      .query(`
        SELECT id, nome, email
        FROM usuarios
        WHERE email = @email
          AND senha = @senha
      `);

    if (result.recordset.length === 0) {
      return res.status(401).json({ erro: "Email ou senha inválidos" });
    }

    res.json(result.recordset[0]);
  } catch (err) {
    console.error(err);
    res.status(500).json({ erro: "Erro ao realizar login" });
  }
});

module.exports = router;
