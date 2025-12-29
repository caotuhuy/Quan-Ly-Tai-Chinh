import { ProjectionPoint } from './types';

export const calculateCompoundInterest = (
    principal: number,
    annualRate: number,
    years: number,
    monthlyContribution: number = 0
): ProjectionPoint[] => {
    const points: ProjectionPoint[] = [];
    let currentAmount = principal;
    const monthlyRate = annualRate / 100 / 12;

    for (let year = 0; year <= years; year++) {
        if (year === 0) {
            points.push({ year, amount: Math.round(currentAmount) });
            continue;
        }

        for (let month = 1; month <= 12; month++) {
            currentAmount = (currentAmount + monthlyContribution) * (1 + monthlyRate);
        }

        points.push({ year, amount: Math.round(currentAmount) });
    }

    return points;
};

export const formatCurrency = (amount: number): string => {
    return new Intl.NumberFormat('en-US', {
        style: 'currency',
        currency: 'USD',
        maximumFractionDigits: 0,
    }).format(amount);
};
