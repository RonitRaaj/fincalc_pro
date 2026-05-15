const { round } = require('./utils');

/**
 * Calculates Simple Interest.
 * Formula: Interest = Principal * (Rate / 100) * Time
 * @param {number} principal - The Principal amount.
 * @param {number} rate - Annual interest rate in percentage (e.g., 5 for 5%).
 * @param {number} time - Time period in years.
 * @returns {number} The calculated simple interest.
 */
const simple = (principal, rate, time) => round(principal * (rate / 100) * time);

/**
 * Calculates Compound Interest.
 * Formula: Amount = Principal * (1 + Rate/100)^Time
 * @param {number} principal - The Principal amount.
 * @param {number} rate - Annual interest rate in percentage.
 * @param {number} time - Time period in years.
 * @param {number} [compoundingFrequency=1] - Number of times interest is compounded per year (default is 1).
 * @returns {number} The calculated compound interest.
 */
const compound = (principal, rate, time, compoundingFrequency = 1) => {
    const amount = principal * Math.pow((1 + (rate / 100) / compoundingFrequency), (compoundingFrequency * time));
    return round(amount - principal);
};


/**
 * Estimates years to double an investment using the Rule of 72.
 * Formula: Years to Double = 72 / Annual Interest Rate
 * @param {number} rate - Annual interest rate in percentage.
 * @returns {number} Estimated years to double.
 */
const yearsToDouble = (rate) => round(72 / rate);

module.exports = { simple, compound, yearsToDouble };