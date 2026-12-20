const http = require('http');

const PORT = process.env.PORT || 3000;
const { sendJson } = require('./utils');

const server = http.createServer((req, res) => {
  sendJson(res, 200, { message: 'hello' });
});

server.listen(PORT, () => {
  console.log(`Server listening on port ${PORT}`);
});