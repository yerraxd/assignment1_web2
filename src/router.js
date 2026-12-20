const { sendJson } = require('./utils');

const handlers = require('./handlers');
const routes = [
    { method: 'GET', path: '/', handler: handlers.getInfo },
];

function route(req, res) {
  const url = new URL(req.url, `http://${req.headers.host}`);

  for (const r of routes) {
    if (r.method === req.method && r.path === url.pathname) {
      return r.handler(req, res);
    }
  }

  sendJson(res, 404, { error: { status: 404, message: 'Not found' } });
}

module.exports = { route };