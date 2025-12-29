import { DashboardShell } from "@/components/dashboard/DashboardShell";
import { RiskMetrics } from "@/lib/types";

export default function IndexFundsPage() {
    const riskMetrics: RiskMetrics = {
        riskLevel: "High",
        volatility: "Market Dependent",
        description: "Index funds track market indices like the S&P 500, offering good growth potential with market volatility."
    };

    return (
        <DashboardShell
            title="S&P 500 Index Fund"
            defaultRate={8.0}
            riskMetrics={riskMetrics}
        />
    );
}
