
const sql = require('mssql/msnodesqlv8');
require('dotenv').config();

const config = {
    server: process.env.DB_SERVER,
    database: process.env.DB_DATABASE,
    options: {
        trustedConnection: true,
        trustServerCertificate: true
    },
    driver: 'msnodesqlv8',
    connectionString: `Driver={ODBC Driver 18 for SQL Server};Server=${process.env.DB_SERVER};Database=${process.env.DB_DATABASE};Trusted_Connection=Yes;TrustServerCertificate=Yes;`
};

async function conectarDB() {
    try {
        const pool = await sql.connect(config);
        console.log('Conexión exitosa con SQL Server');
        return pool;
    } catch (error) {
        console.error('Error al conectar con SQL Server:', error.message);
        throw error;
    }
}

module.exports = { sql, conectarDB };