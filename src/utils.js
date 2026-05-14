const round = (num) => Math.round((num + Number.EPSILON) * 100) / 100;
module.exports = { round };