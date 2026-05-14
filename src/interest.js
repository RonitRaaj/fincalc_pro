const { round } = require('./utils');

const simple = (p, r, t) => round(p * (r / 100) * t);

const compound = (p, r, t, n = 1) => {
    const amount = p * Math.pow((1 + (r / 100) / n), (n * t));
    return round(amount - p);
};

module.exports = { simple, compound };