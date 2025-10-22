const express = require('express');
const client = require('prom-client');

const app = express();
const port = 3000;

const register = new client.Registry();
client.collectDefaultMetrics({ register }); 

const httpRequestCounter = new client.Counter({
  name: 'http_requests_total',
  help: 'Total de requisições HTTP recebidas',
  labelNames: ['method', 'route', 'status_code'],
});

register.registerMetric(httpRequestCounter);

//Definir endpoints

app.get('/', (req, res) => {
  httpRequestCounter.inc({ method: 'GET', route: '/', status_code: 200 });
  res.send('Olá, DevOps! Acesse /metrics para ver os dados de monitoramento.');
});

app.get('/metrics', async (req, res) => {
  try {
    res.set('Content-Type', register.contentType);
    res.end(await register.metrics());
  } catch (err) {
    res.status(500).end(err);
  }
});

app.listen(port, () => {
  console.log(`Aplicação rodando em http://localhost:${port}`);
});