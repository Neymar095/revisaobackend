const mariadb = require('mariadb');

const pool = mariadb.createPool({
    host: 'localhost',
    user: 'root',
    password: 'root',
    database: 'client_order_system',
    port: 3306,
    connectionLimit: 10
});

// Função para executar queries usando uma conexão do pool
async function query(sql, params) {
    let conn;
    try {
        conn = await pool.getConnection();
        const rows = await conn.query(sql, params);
        return rows;
    } finally {
        if (conn) conn.release();
    }
}

module.exports = {
    query
};

