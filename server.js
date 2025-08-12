const express = require('express');

const app = express();

// Middleware para interpretar JSON
app.use(express.json());

const clientRoutes = require('./routes/clients');
const orderRoutes = require('./routes/order');

app.use('/api/clients', clientRoutes);
app.use('/api/orders', orderRoutes);

app.get('/', (req, res) => {
    res.json({
        message: 'API rodando!',
        timestamp: new Date().toISOString()
    });
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
    console.log(`Servidor rodando em http://localhost:${PORT}`);
});

module.exports = app;
