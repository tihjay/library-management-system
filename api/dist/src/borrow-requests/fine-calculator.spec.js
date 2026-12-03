"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const fine_calculator_1 = require("./fine-calculator");
describe('calculateFine', () => {
    it('returns zero for on-time return', () => {
        const dueDate = new Date('2026-01-10');
        const returnDate = new Date('2026-01-10');
        expect((0, fine_calculator_1.calculateFine)(dueDate, returnDate, 5)).toBe(0);
    });
    it('calculates fine for late return', () => {
        const dueDate = new Date('2026-01-10');
        const returnDate = new Date('2026-01-13');
        expect((0, fine_calculator_1.calculateFine)(dueDate, returnDate, 5)).toBe(15);
    });
});
//# sourceMappingURL=fine-calculator.spec.js.map