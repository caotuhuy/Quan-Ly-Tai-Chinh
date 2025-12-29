export interface RiskMetrics {
    riskLevel: 'Low' | 'Medium' | 'High' | 'Very High';
    volatility: string;
    description: string;
}

export interface InvestmentData {
    id: string;
    name: string;
    type: 'Savings' | 'Bond' | 'Index Fund' | 'Crypto';
    metrics: RiskMetrics;
    baseReturnRate: number; // Annual %
}

export interface ProjectionPoint {
    year: number;
    amount: number;
}
