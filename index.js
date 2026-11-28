const express = require('express');
const app = express();
const PORT = Number(process.env.PORT) || 3000;
const HOST = process.env.HOST || '0.0.0.0';
const ENV = process.env.NODE_ENV || 'development';

app.get('/', (req, res) => {
    res.send('Hello Word!!');
});

app.listen(PORT, '0.0.0.0', () => {
    console.log(`Servidor Express: http://[${ENV}] ${HOST}:${PORT}`);
});