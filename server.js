// server.js
const express = require('express');
const cors = require('cors');
const app = express();
const PORT = 3000;

app.use(cors());
app.use(express.json());

let orders = [];

// Rota para listar todas as encomendas
app.get('/api/orders', (req, res) => {
    res.json(orders);
});

// Rota para adicionar uma nova encomenda
app.post('/api/orders', (req, res) => {
    const { customerName, orderDescription, orderStatus } = req.body;

    if (!customerName || !orderDescription || !orderStatus) {
        return res.status(400).json({ error: 'Todos os campos são obrigatórios.' });
    }

    const newOrder = { customerName, orderDescription, orderStatus };
    orders.push(newOrder);
    res.status(201).json(newOrder);
});

app.listen(PORT, () => {
    console.log(`Servidor rodando em http://localhost:${PORT}`);
});
