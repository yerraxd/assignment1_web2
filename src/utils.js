class HttpError extends Error {
  constructor(status, message, details) {
    super(message);
    this.status = status;
    this.details = details;
  }
}

function sendJson(res, status, body) {
  res.writeHead(status, { 'Content-Type': 'application/json; charset=utf-8' });
  res.end(body === undefined ? undefined : JSON.stringify(body));
}

function sendError(res, status, message, details) {
  const error = { status, message };
  if (details) {
    error.details = details;
  }
  sendJson(res, status, { error });
}

module.exports = { HttpError, sendJson, sendError };