
const express = require('express');

const app = express();

app.get('/', (req, res) => {
    res.status(200).send(`
        <html>
            <head>
                <title>Hola Mundo DevOps</title>
            </head>
            <body>
                <h1>¡Hola Mundo!</h1>
                <p>Mi primera aplicación con JavaScript y DevOps.</p>
                <p>Aplicación desplegada con CI/CD.</p>
            </body>
        </html>
    `);
});

app.get('/api/saludo', (req, res) => {
    res.status(200).json({
        mensaje: 'Hola Mundo desde Node.js!'
    });
});

module.exports = app;
