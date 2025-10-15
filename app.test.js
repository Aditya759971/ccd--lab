// test/test.js
const http = require('http');

const options = { hostname: 'localhost', port: process.env.TEST_PORT || 80, path: '/', method: 'GET' };

const req = http.request(options, res => {
  if (res.statusCode === 200) {
    console.log('Test: OK');
    process.exit(0);
  } else {
    console.error('Test: Failed, status', res.statusCode);
    process.exit(1);
  }
});

req.on('error', err => {
  console.error('Test: Error', err.message);
  process.exit(1);
});

req.end();
