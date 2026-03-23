const mysql = require('mysql2')

const db = mysql.createConnection({
    host: 'localhost',
    user: 'root',
    password: 'alunolab',
    database: 'use_cpf',
    port: '3303'
})

db.connect((err) => {
    if (err) {
        console.log("Erro ao conectar:", err)
    } else {
        console.log("Banco conectado!")
    }
})

module.exports = db