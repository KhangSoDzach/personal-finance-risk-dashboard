export type AssetType = 'savings' | 'bonds' | 'index-funds' | 'crypto';

export interface AssetData {
    id: AssetType;
    name: string;
    riskLevel: 'Low' | 'Medium' | 'High' | 'Extreme';
    volatility: number; // 0-10 scale
    expectedReturn: number; // Annual percentage (e.g. 0.05 for 5%)
    description: string;
}

export const ASSETS: Record<AssetType, AssetData> = {
    savings: {
        id: 'savings',
        name: 'High Yield Savings',
        riskLevel: 'Low',
        volatility: 1,
        expectedReturn: 0.045, // 4.5%
        description: 'FDIC insured accounts with guaranteed returns.',
    },
    bonds: {
        id: 'bonds',
        name: 'Government Bonds',
        riskLevel: 'Medium',
        volatility: 3,
        expectedReturn: 0.055, // 5.5%
        description: 'Fixed income securities backed by government.',
    },
    'index-funds': {
        id: 'index-funds',
        name: 'S&P 500 Index Funds',
        riskLevel: 'High',
        volatility: 6,
        expectedReturn: 0.10, // 10%
        description: 'Diversified portfolio of top 500 US companies.',
    },
    crypto: {
        id: 'crypto',
        name: 'Cryptocurrency',
        riskLevel: 'Extreme',
        volatility: 10,
        expectedReturn: 0.25, // 25% (High potential, high risk)
        description: 'Decentralized digital assets with high volatility.',
    },
};
