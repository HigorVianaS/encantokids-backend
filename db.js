const sql = require("mssql");

const config = {
    user: "sa",
    password: "Enc@ntoKids2026#@!",
    server: "localhost",
    database: "encantokids",
    options: {
        encrypt: false,
        trustServerCertificate: true
    }
};

const poolPromise = new sql.ConnectionPool(config)
    .connect()
    .then(pool => {
        console.log("✅ Pool SQL conectado");
        return pool;
    })
    .catch(err => {
        console.error("❌ Erro no pool SQL:", err);
        process.exit(1);
    });

module.exports = {
    sql,
    poolPromise
};
