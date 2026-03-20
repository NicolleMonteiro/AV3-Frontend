const express = require("express");
const cors = require("cors");
require("dotenv").config();

const app = express();

app.use(cors());
app.use(express.json());

const funcionarioRoutes = require("./controller/funcionarioController");
app.use("/", funcionarioRoutes);

const PORT = process.env.PORT || 3071;

app.listen(PORT, () => {
    console.log(`Servidor rodando em http://localhost:${PORT}`);
});