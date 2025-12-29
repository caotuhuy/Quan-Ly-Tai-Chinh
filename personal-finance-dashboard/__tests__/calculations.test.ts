import { calculateCompoundInterest } from '../lib/calculations';

describe('calculateCompoundInterest', () => {
    it('should calculate basic compound interest correctly without contributions', () => {
        // Principal: 1000, Rate: 5%, Years: 1, Contribution: 0
        // roughly 1000 * 1.05 = 1050 (if annual compounding)
        // with monthly compounding: 1000 * (1 + 0.05/12)^12 approx 1051
        const result = calculateCompoundInterest(1000, 5, 1);
        expect(result.length).toBe(2); // Year 0 and Year 1
        expect(result[0].amount).toBe(1000);
        expect(result[1].amount).toBeGreaterThan(1050);
        expect(result[1].amount).toBeLessThan(1052);
    });

    it('should handle zero years', () => {
        const result = calculateCompoundInterest(1000, 5, 0);
        expect(result.length).toBe(1);
        expect(result[0].amount).toBe(1000);
    });

    it('should handle monthly contributions', () => {
        // Principal: 0, Rate: 0%, Years: 1, Contribution: 100
        // Should be 1200
        const result = calculateCompoundInterest(0, 0, 1, 100);
        expect(result[1].amount).toBe(1200);
    });
});
