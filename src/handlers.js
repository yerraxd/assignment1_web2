const { sendJson } = require('./utils');

function getInfo(req, res) {
  sendJson(res, 200, {
    data: {
      fullName: 'Имя Фамилия',
      group: 'XX-0000',
      variant: 0,
      resource: 'tasks',
      endpoints: ['GET /'],
    },
  });
}

module.exports = { getInfo };