import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { RiskMetrics } from "@/lib/types"
import { TrendingUp, TrendingDown, Activity } from "lucide-react"

interface RiskIndicatorProps {
    metrics: RiskMetrics;
}

export function RiskIndicator({ metrics }: RiskIndicatorProps) {
    const getColor = (level: string) => {
        switch (level) {
            case 'Low': return 'bg-emerald-500/10 text-emerald-500 border-emerald-500/20';
            case 'Medium': return 'bg-yellow-500/10 text-yellow-500 border-yellow-500/20';
            case 'High': return 'bg-orange-500/10 text-orange-500 border-orange-500/20';
            case 'Very High': return 'bg-red-500/10 text-red-500 border-red-500/20';
            default: return 'bg-slate-500/10 text-slate-500';
        }
    }

    return (
        <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">
                    Risk Profile
                </CardTitle>
                <Activity className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
                <div className="flex flex-col gap-2">
                    <div className="flex items-center justify-between">
                        <span className="text-2xl font-bold">{metrics.riskLevel}</span>
                        <div className={`px - 2.5 py - 0.5 rounded - full text - xs font - semibold border ${getColor(metrics.riskLevel)} `}>
                            Volatility: {metrics.volatility}
                        </div>
                    </div>
                    <p className="text-xs text-muted-foreground">
                        {metrics.description}
                    </p>
                </div>
            </CardContent>
        </Card>
    )
}
