const { round } = require('./utils');

const emi = (p, r, n) => {
    const monthlyRate = r / (12 * 100);
    const emiAmount = p * monthlyRate * Math.pow(1 + monthlyRate, n) / (Math.pow(1 + monthlyRate, n) - 1);
    return round(emiAmount);
};

module.exports = { emi };