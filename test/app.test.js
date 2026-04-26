const request = require('supertest');
const app = require('../src/app');

describe('Pruebas Unitarias - Hola Mundo API', () => {

  test('GET / - debe retornar mensaje Hola Mundo', async () => {
    const res = await request(app).get('/');
    expect(res.statusCode).toBe(200);
    expect(res.body.message).toBe('Hola Mundo desde DevOps CI/CD!');
    expect(res.body.version).toBe('1.0.0');
    expect(res.body.timestamp).toBeDefined();
  });

  test('GET /health - debe retornar status OK', async () => {
    const res = await request(app).get('/health');
    expect(res.statusCode).toBe(200);
    expect(res.body.status).toBe('OK');
  });

  test('GET /ruta-inexistente - debe retornar 404', async () => {
    const res = await request(app).get('/ruta-inexistente');
    expect(res.statusCode).toBe(404);
  });

});
