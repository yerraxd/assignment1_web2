const http = require('http');
const { route } = require('./router');
const { HttpError, sendError } = require('./utils');

const PORT = process.env.PORT || 3000;

const server = http.createServer((req, res) => {
  const start = Date.now();
  res.on('finish', () => {
    const ms = Date.now() - start;
    console.log(`[${new Date().toISOString()}] ${req.method} ${req.url} ${res.statusCode} - ${ms}ms`);
  });

  route(req, res).catch((err) => {
    if (err instanceof HttpError) {
      return sendError(res, err.status, err.message, err.details);
    }
    sendError(res, 500, 'Internal server error');
  });
});

server.listen(PORT, () => {
  console.log(`Server listening on port ${PORT}`);
});