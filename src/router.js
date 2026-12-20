const { sendJson } = require('./utils');
const handlers = require('./handlers');

const routes = [
  { method: 'GET', path: '/', handler: handlers.getInfo },
];

function route(req, res) {
  const url = new URL(req.url, `http://${req.headers.host}`);
  const allowed = [];

  for (const r of routes) {
    if (r.path !== url.pathname) continue;

    if (r.method === req.method) {
      return r.handler(req, res);
    }
    allowed.push(r.method);
  }

  if (allowed.length > 0) {
    res.setHeader('Allow', allowed.join(', '));
    return sendJson(res, 405, {
      error: { status: 405, message: 'Method not allowed' },
    });
  }

  sendJson(res, 404, { error: { status: 404, message: 'Not found' } });
}

module.exports = { route };