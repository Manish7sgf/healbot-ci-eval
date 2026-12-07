const dayjs = require('dayjs');

function formatDate(d) {
  return dayjs(d).format('YYYY/MM/DD');
}

module.exports = { formatDate };
