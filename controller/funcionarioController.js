const express = require("express");
const router = express.Router();

const repository = require("../repository/funcionarioRepository");

// GET - listar funcionários
router.get("/funcionarios", async (req, res) => {
    try {
        const dados = await repository.listar();
        res.json(dados);
    } catch (error) {
        res.status(500).json({ erro: "Erro ao listar funcionários" });
    }
});

// POST - cadastrar funcionário
router.post("/funcionarios", async (req, res) => {
    try {
        const { nome, cpf, funcao } = req.body;

        if (!nome || !cpf || !funcao) {
            return res.status(400).json({ erro: "Preencha todos os campos" });
        }

        await repository.cadastrar({ nome, cpf, funcao });

        res.json({ mensagem: "Funcionário cadastrado com sucesso!" });
    } catch (error) {
        res.status(500).json({ erro: "Erro ao cadastrar funcionário" });
    }
});

module.exports = router;