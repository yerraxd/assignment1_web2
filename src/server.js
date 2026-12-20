const http = require('http');
const { route } = require('./router');
const { HttpError, sendError } = require('./utils');

const PORT = process.env.PORT || 3000;

function handleError(err, res) {
  if (res.headersSent) {
    res.end();
    return;
  }

  if (err instanceof HttpError) {
    sendError(res, err.status, err.message, err.details);
    return;
  }

  console.error('Unexpected error:', err);
  sendError(res, 500, 'Internal server error');
}

const server = http.createServer(async (req, res) => {
  const start = Date.now();
  res.on('finish', () => {
    const ms = Date.now() - start;
    console.log(`[${new Date().toISOString()}] ${req.method} ${req.url} ${res.statusCode} - ${ms}ms`);
  });

  try {
    await route(req, res);
  } catch (err) {
    handleError(err, res);
  }
});

process.on('unhandledRejection', (reason) => {
  console.error('Unhandled rejection:', reason);
});

process.on('uncaughtException', (err) => {
  console.error('Uncaught exception:', err);
});

server.listen(PORT, () => {
  console.log(`Server listening on port ${PORT}`);
});