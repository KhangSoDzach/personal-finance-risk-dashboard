import { calculateProjection, formatCurrency } from '@/lib/calculations';

describe('calculateProjection', () => {
    it('should calculate correct compound interest for 1 year', () => {
        const result = calculateProjection(1000, 0.10, 1);
        // Year 0: 1000
        // Year 1: 1000 * 1.1 = 1100
        expect(result).toHaveLength(2);
        expect(result[1].value).toBe(1100);
    });

    it('should calculate correct compound interest for 5 years', () => {
        const result = calculateProjection(1000, 0.10, 5);
        // 1000 * (1.1)^5 = 1610.51
        expect(result).toHaveLength(6);
        expect(result[5].value).toBe(1610.51);
    });

    it('should handle 0 years', () => {
        const result = calculateProjection(1000, 0.10, 0);
        expect(result).toHaveLength(1);
        expect(result[0].value).toBe(1000);
    });

    it('should handle 0% return', () => {
        const result = calculateProjection(1000, 0, 5);
        expect(result[5].value).toBe(1000);
    });
});

describe('formatCurrency', () => {
    it('should format numbers clearly', () => {
        expect(formatCurrency(1234.56)).toBe('$1,235');
        expect(formatCurrency(10000)).toBe('$10,000');
    });
});
