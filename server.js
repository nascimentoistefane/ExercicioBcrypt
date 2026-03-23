const express = require('express')
const cors = require('cors')
const bcrypt = require('bcryptjs')
const db = require('./db')

const app = express()

app.use(cors())
app.use(express.json())

// ROTA POST /cpf
app.post('/cpf', async (req, res) => {
    const { cpf } = req.body

    try {
        // criptografar cpf
        const hash = await bcrypt.hash(cpf, 10)

        const sql = "INSERT INTO cpf (cpf) VALUES (?)"

        db.query(sql, [hash], (erro) => {
            if (erro) {
                return res.status(500).json(erro)
            }

            res.json({ msg: "CPF criptografado e salvo com sucesso!" })
        })

    } catch (err) {
        res.status(500).json(err)
    }
})
const PORT = 3000
// iniciar servidor
app.listen(3000, () => {
    console.log("Servidor rodando na porta 3000", PORT)
})