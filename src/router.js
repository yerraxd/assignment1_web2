const handlers = require('./handlers');
const { sendError } = require('./utils');

const routes = [
  { method: 'GET', path: '/', handler: handlers.getInfo },
  { method: 'GET', path: '/api/contacts', handler: handlers.getAll },
  { method: 'GET', path: '/api/contacts/:id', handler: handlers.getOne },
  { method: 'POST', path: '/api/contacts', handler: handlers.create },
  { method: 'PUT', path: '/api/contacts/:id', handler: handlers.replace },
  { method: 'PATCH', path: '/api/contacts/:id', handler: handlers.update },
  { method: 'DELETE', path: '/api/contacts/:id', handler: handlers.remove },
];

function matchPath(pattern, pathname) {
  const patternParts = pattern.split('/').filter(Boolean);
  const pathParts = pathname.split('/').filter(Boolean);

  if (patternParts.length !== pathParts.length) {
    return null;
  }

  const params = {};
  for (let i = 0; i < patternParts.length; i++) {
    if (patternParts[i].startsWith(':')) {
      params[patternParts[i].slice(1)] = pathParts[i];
    } else if (patternParts[i] !== pathParts[i]) {
      return null;
    }
  }
  return params;
}

async function route(req, res) {
  const url = new URL(req.url, `http://${req.headers.host}`);
  const allowed = [];

  for (const r of routes) {
    const params = matchPath(r.path, url.pathname);
    if (!params) continue;

    if (r.method === req.method) {
      return r.handler(req, res, { params, query: url.searchParams });
    }
    allowed.push(r.method);
  }

  if (allowed.length > 0) {
    res.setHeader('Allow', allowed.join(', '));
    return sendError(res, 405, 'Method not allowed');
  }

  sendError(res, 404, 'Route not found');
}

module.exports = { route };