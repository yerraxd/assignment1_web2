const { sendJson } = require('./utils');

function getInfo(req, res) {
  sendJson(res, 200, {
    data: {
      fullName: 'Orynbassarov Yerassyl',
      group: 'SE-2530',
      variant: 0,
      resource: 'tasks',
      endpoints: ['GET /'],
    },
  });
}

module.exports = { getInfo };