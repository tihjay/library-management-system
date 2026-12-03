"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.calculateFine = calculateFine;
function calculateFine(dueDate, returnDate, ratePerDay) {
    if (returnDate <= dueDate) {
        return 0;
    }
    const millisecondsLate = returnDate.getTime() - dueDate.getTime();
    const daysLate = Math.ceil(millisecondsLate / (1000 * 60 * 60 * 24));
    return daysLate * ratePerDay;
}
//# sourceMappingURL=fine-calculator.js.map