export interface ProjectionResult {
    year: number;
    value: number;
    invested: number;
}

/**
 * Calculates investment projection based on compound interest.
 * Assumes a single lump sum investment for simplicity unless monthly contribution is added.
 * 
 * @param principal Initial investment amount
 * @param annualRate Annual return rate (decimal, e.g. 0.05)
 * @param years Duration in years
 * @returns Array of projection data points per year
 */
export function calculateProjection(
    principal: number,
    annualRate: number,
    years: number
): ProjectionResult[] {
    const data: ProjectionResult[] = [];

    // Starting point (Year 0)
    data.push({
        year: 0,
        value: principal,
        invested: principal,
    });

    let currentValue = principal;

    for (let i = 1; i <= years; i++) {
        currentValue = currentValue * (1 + annualRate);
        data.push({
            year: i,
            value: Number(currentValue.toFixed(2)),
            invested: principal,
        });
    }

    return data;
}

export function formatCurrency(value: number): string {
    return new Intl.NumberFormat('en-US', {
        style: 'currency',
        currency: 'USD',
        minimumFractionDigits: 0,
        maximumFractionDigits: 0,
    }).format(value);
}
