const express = require("express");
const router = express.Router();
const sql = require("mssql");

router.post("/", async (req, res) => {
  const { usuario_id, forma_pagamento, itens } = req.body;

  if (!itens || itens.length === 0) {
    return res.status(400).json({ erro: "Carrinho vazio" });
  }

  // 🔒 GARANTE QUE TODA QUANTIDADE EXISTE
  const itensCorrigidos = itens.map((item) => ({
    ...item,
    quantidade: item.quantidade ? Number(item.quantidade) : 1,
    preco: Number(item.preco)
  }));

  // 🔢 CALCULA TOTAL SEM DAR NaN
  const total = itensCorrigidos.reduce(
    (soma, item) => soma + item.preco * item.quantidade,
    0
  );

  // 🛑 SEGURANÇA EXTRA
  if (isNaN(total)) {
    return res.status(400).json({
      erro: "Total inválido. Verifique os itens do carrinho."
    });
  }

  try {
    const pool = await sql.connect();

    // 🧾 CRIA PEDIDO
    const pedidoResult = await pool
      .request()
      .input("usuario_id", sql.Int, usuario_id || null)
      .input("total", sql.Decimal(10, 2), total)
      .input("forma_pagamento", sql.VarChar, forma_pagamento)
      .query(`
        INSERT INTO pedidos (usuario_id, total, forma_pagamento, status)
        OUTPUT INSERTED.id
        VALUES (@usuario_id, @total, @forma_pagamento, 'PENDENTE')
      `);

    const pedidoId = pedidoResult.recordset[0].id;

    // 📦 ITENS DO PEDIDO
    for (const item of itensCorrigidos) {
      await pool
        .request()
        .input("pedido_id", sql.Int, pedidoId)
        .input("produto_id", sql.Int, item.id)
        .input("tamanho", sql.VarChar, item.tamanho || null)
        .input("quantidade", sql.Int, item.quantidade)
        .input("preco", sql.Decimal(10, 2), item.preco)
        .query(`
          INSERT INTO pedido_itens
          (pedido_id, produto_id, tamanho, quantidade, preco)
          VALUES
          (@pedido_id, @produto_id, @tamanho, @quantidade, @preco)
        `);
    }

    res.json({
      sucesso: true,
      pedido_id: pedidoId,
      total
    });

  } catch (err) {
    console.error("ERRO AO FINALIZAR PEDIDO:", err);
    res.status(500).json({ erro: "Erro ao finalizar pedido" });
  }
});

router.put("/:id/pagar", async (req, res) => {
  const { id } = req.params;

  try {
    const pool = await sql.connect();

    await pool
      .request()
      .input("id", sql.Int, id)
      .query(`
        UPDATE pedidos
        SET status = 'PAGO'
        WHERE id = @id
      `);

    res.json({ sucesso: true });

  } catch (err) {
    console.error(err);
    res.status(500).json({ erro: "Erro ao atualizar pedido" });
  }
});


module.exports = router;
