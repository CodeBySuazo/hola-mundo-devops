const express = require('express');
const app = express();

app.get('/', (req, res) => {
  res.json({
    message: 'Hola Mundo desde DevOps CI/CD!',
    version: '1.0.0',
    timestamp: new Date().toISOString()
  });
});

app.get('/health', (req, res) => {
  res.json({ status: 'OK' });
});

module.exports = app;
