const sql = require("mssql");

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

const poolPromise = new sql.ConnectionPool(dbConfig)
  .connect()
  .then(pool => {
    console.log("✅ Banco local conectado");
    return pool;
  })
  .catch(err => {
    console.error("❌ Erro ao conectar no banco:", err);
  });

module.exports = {
  sql,
  poolPromise
};
