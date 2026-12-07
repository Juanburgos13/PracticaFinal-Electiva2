
const test = require('node:test');
const assert = require('node:assert');
const app = require('../src/app');

test('La ruta principal debe responder correctamente', async () => {
    const server = app.listen(0);

    try {
        const port = server.address().port;

        const response = await fetch(`http://127.0.0.1:${port}/`);

        const body = await response.text();

        assert.strictEqual(response.status, 200);
        assert.ok(body.includes('¡Hola Mundo!'));
    } finally {
        await new Promise((resolve, reject) => {
            server.close((error) => {
                if (error) reject(error);
                else resolve();
            });
        });
    }
});

test('La API debe devolver el mensaje correcto', async () => {
    const server = app.listen(0);

    try {
        const port = server.address().port;

        const response = await fetch(
            `http://127.0.0.1:${port}/api/saludo`
        );

        const data = await response.json();

        assert.strictEqual(response.status, 200);
        assert.strictEqual(data.mensaje, 'Hola Mundo desde Node.js!');
    } finally {
        await new Promise((resolve, reject) => {
            server.close((error) => {
                if (error) reject(error);
                else resolve();
            });
        });
    }
});
