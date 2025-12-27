import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { AssetData } from "@/lib/constants"
import { cn } from "@/lib/utils"

interface RiskVisualizerProps {
    asset: AssetData;
}

export function RiskVisualizer({ asset }: RiskVisualizerProps) {
    // Calculate a color based on risk
    const getRiskColor = (risk: string) => {
        switch (risk) {
            case 'Low': return "bg-emerald-500";
            case 'Medium': return "bg-yellow-500";
            case 'High': return "bg-orange-500";
            case 'Extreme': return "bg-red-500";
            default: return "bg-blue-500";
        }
    };

    const volatilityPercentage = (asset.volatility / 10) * 100;

    return (
        <Card>
            <CardHeader className="pb-2">
                <CardTitle className="text-sm font-medium text-muted-foreground">
                    Risk Profile
                </CardTitle>
            </CardHeader>
            <CardContent>
                <div className="flex items-end justify-between mb-2">
                    <div className="text-2xl font-bold">{asset.riskLevel} Risk</div>
                    <div className="text-sm text-muted-foreground">Volatility: {asset.volatility}/10</div>
                </div>

                {/* Risk Bar */}
                <div className="h-3 w-full bg-secondary rounded-full overflow-hidden">
                    <div
                        className={cn("h-full transition-all duration-500 ease-out", getRiskColor(asset.riskLevel))}
                        style={{ width: `${volatilityPercentage}%` }}
                    />
                </div>

                <p className="mt-4 text-xs text-muted-foreground">
                    {asset.description}
                </p>
            </CardContent>
        </Card>
    )
}
