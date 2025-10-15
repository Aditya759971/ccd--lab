// app.js
const express = require('express');
const app = express();
const port = 80;

app.get('/', (req, res) => {
  res.send('Hello from CI/CD sample app!');
});

app.get('/health', (req, res) => {
  res.json({status: 'ok'});
});

app.listen(port, () => {
  console.log(`App listening on port ${port}`);
});
