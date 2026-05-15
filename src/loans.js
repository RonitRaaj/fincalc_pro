const { round } = require('./utils');


/**
 * Calculates Equated Monthly Installment (EMI).
 * Formula: EMI = [P * R * (1 + R)^N] / [(1 + R)^N - 1]
 * Where: P = Principal, R = Monthly Rate (Annual / 12 / 100), N = Total Months
 * @param {number} principal - Principal loan amount.
 * @param {number} rate - Annual interest rate in percentage.
 * @param {number} months - Loan tenure in total months.
 * @returns {number} Monthly EMI amount.
 */
const emi = (principal, rate, months) => {
    const monthlyRate = rate / (12 * 100);
    const emiAmount = principal * monthlyRate * Math.pow(1 + monthlyRate, months) / (Math.pow(1 + monthlyRate, months) - 1);
    return round(emiAmount);
};

/**
 * Generates a full amortization schedule for a reducing balance loan.
 * The schedule includes monthly breakdown of principal paid, interest paid, and remaining balance.
 * Monthly Step-by-Step Formulas:
 * 1. Interest Part = Outstanding Principal * Monthly Rate
 * 2. Principal Part = Monthly EMI - Interest Part
 * 3. New Balance = Outstanding Principal - Principal Part
 * @param {number} principal - Total loan amount.
 * @param {number} annualRate - Annual interest rate in percentage.
 * @param {number} months - Loan tenure in months.
 * @returns {Array<Object>} Array of monthly payment breakdowns.
 */
const amortizationSchedule = (principal, annualRate, months) => {
    const monthlyRate = annualRate / (12 * 100);
    const monthlyEmi = emi(principal, annualRate, months);
    let remainingBalance = principal;
    const schedule = [];

    for (let i = 1; i <= months; i++) {
        const interestPaid = round(remainingBalance * monthlyRate);
        const principalPaid = round(monthlyEmi - interestPaid);
        remainingBalance = round(remainingBalance - principalPaid);

        schedule.push({
            month: i,
            emi: monthlyEmi,
            principalPaid,
            interestPaid,
            remainingBalance: Math.max(0, remainingBalance)
        });
    }

    return schedule;
};

/**
 * Calculates the total interest payable over the full loan tenure.
 * Formula: Total Interest = (Monthly EMI * Total Months) - Principal
 * @param {number} p - Principal loan amount.
 * @param {number} r - Annual interest rate in percentage.
 * @param {number} n - Loan tenure in months.
 * @returns {number} Total interest amount.
 */
const totalInterest = (principal, rate, months) => {
    const monthlyEmi = emi(principal, rate, months);
    return round((monthlyEmi * months) - principal);
};

/**
 * Calculates the total loan tenure (number of months) required to pay off a loan 
 * given a fixed monthly payment (EMI).
 * Formula: Months = log(EMI / (EMI - Principal * Monthly Rate)) / log(1 + Monthly Rate)
 * @param {number} principal - The Principal loan amount (e.g., 5000).
 * @param {number} rate - Annual interest rate in percentage (e.g., 12 for 12%).
 * @param {number} emi - The fixed Monthly EMI the user intends to pay (e.g., 200).
 * @returns {number} The total number of months required to settle the loan, rounded up.
 * @throws {Error} If the monthly EMI is less than or equal to the monthly interest accrued.
 */
const calculateTenure = (principal, rate, emi) => {
    const monthlyRate = rate / (12 * 100);

    // Safety Check: If EMI is too low, the debt grows forever
    if (emi <= principal * monthlyRate) {
        throw new Error("EMI must be greater than the monthly interest accrued for the loan to be repaid.");
    }
    
    const n = Math.log(emi / (emi - principal * monthlyRate)) / Math.log(1 + monthlyRate);
    return Math.ceil(n);
};

module.exports = { emi, amortizationSchedule, totalInterest, calculateTenure };