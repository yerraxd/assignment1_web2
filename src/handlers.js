const { HttpError, sendJson } = require('./utils');
const { readAll } = require('./storage');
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

module.exports = { getInfo, getAll, getOne };