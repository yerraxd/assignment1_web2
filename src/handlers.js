const crypto = require('crypto');
const { HttpError, sendJson, parseBody } = require('./utils');
const { readAll, writeAll } = require('./storage');
const { validateContact } = require('./validate');
const { student, resource } = require('./config');

async function getInfo(req, res) {
  sendJson(res, 200, {
    data: {
      fullName: student.fullName,
      group: student.group,
      variant: student.variant,
      resource,
      endpoints: [
        'GET /',
        'GET /api/contacts',
        'GET /api/contacts/:id',
        'POST /api/contacts',
        'PUT /api/contacts/:id',
        'PATCH /api/contacts/:id',
        'DELETE /api/contacts/:id',
      ],
    },
  });
}

async function getAll(req, res, { query }) {
  let contacts = await readAll();

  const group = query.get('group');
  if (group !== null) {
    contacts = contacts.filter(
      (c) => String(c.group).toLowerCase() === group.toLowerCase()
    );
  }

  sendJson(res, 200, { count: contacts.length, data: contacts });
}

async function getOne(req, res, { params }) {
  const contacts = await readAll();
  const contact = contacts.find((c) => c.id === params.id);
  if (!contact) {
    throw new HttpError(404, 'Contact not found');
  }
  sendJson(res, 200, { data: contact });
}

async function create(req, res) {
  const body = await parseBody(req);
  const { errors, data } = validateContact(body);
  if (errors.length > 0) {
    throw new HttpError(400, 'Validation failed', errors);
  }

  const now = new Date().toISOString();
  const contact = {
    id: crypto.randomUUID(),
    ...data,
    createdAt: now,
    updatedAt: now,
  };

  const contacts = await readAll();
  contacts.push(contact);
  await writeAll(contacts);

  res.setHeader('Location', `/api/contacts/${contact.id}`);
  sendJson(res, 201, { data: contact });
}

async function replace(req, res, { params }) {
  const contacts = await readAll();
  const index = contacts.findIndex((c) => c.id === params.id);
  if (index === -1) {
    throw new HttpError(404, 'Contact not found');
  }

  const body = await parseBody(req);
  const { errors, data } = validateContact(body);
  if (errors.length > 0) {
    throw new HttpError(400, 'Validation failed', errors);
  }

  const existing = contacts[index];
  contacts[index] = {
    id: existing.id,
    ...data,
    createdAt: existing.createdAt,
    updatedAt: new Date().toISOString(),
  };
  await writeAll(contacts);

  sendJson(res, 200, { data: contacts[index] });
}

async function update(req, res, { params }) {
  const contacts = await readAll();
  const index = contacts.findIndex((c) => c.id === params.id);
  if (index === -1) {
    throw new HttpError(404, 'Contact not found');
  }

  const body = await parseBody(req);
  const { errors, data } = validateContact(body, true);
  if (errors.length > 0) {
    throw new HttpError(400, 'Validation failed', errors);
  }

  contacts[index] = {
    ...contacts[index],
    ...data,
    updatedAt: new Date().toISOString(),
  };
  await writeAll(contacts);

  sendJson(res, 200, { data: contacts[index] });
}
async function remove(req, res, { params }) {
  const contacts = await readAll();
  const index = contacts.findIndex((c) => c.id === params.id);
  if (index === -1) {
    throw new HttpError(404, 'Contact not found');
  }

  contacts.splice(index, 1);
  await writeAll(contacts);

  sendJson(res, 204);
}

module.exports = { getInfo, getAll, getOne, create, replace, update, remove };