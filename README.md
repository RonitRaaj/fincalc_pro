# Fin-Toolkit-Pro

A modular financial library for calculating interest, EMIs, and more.

## Installation
`npm install your-package-name`

## Usage

```javascript
const { Interest, Loans } = require('your-package-name');

// Calculate Simple Interest
const simple = Interest.simple(1000, 5, 1);
console.log(simple); // 50

// Calculate Monthly EMI
const emi = Loans.emi(100000, 10, 12);
console.log(emi); // 8791.59