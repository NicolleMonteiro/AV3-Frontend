const db = require("../server/db");

const listar = () => {
    return new Promise((resolve, reject) => {
        db.query("SELECT * FROM funcionario", (err, result) => {
            if (err) reject(err);
            else resolve(result);
        });
    });
};

const cadastrar = (funcionario) => {
    return new Promise((resolve, reject) => {
        const sql = "INSERT INTO funcionario (nome, cpf, funcao) VALUES (?, ?, ?)";
        db.query(sql, [funcionario.nome, funcionario.cpf, funcionario.funcao], (err, result) => {
            if (err) reject(err);
            else resolve(result);
        });
    });
};

module.exports = {
    listar,
    cadastrar
};