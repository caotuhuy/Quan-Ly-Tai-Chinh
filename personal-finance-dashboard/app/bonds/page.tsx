import { DashboardShell } from "@/components/dashboard/DashboardShell";
import { RiskMetrics } from "@/lib/types";

export default function BondsPage() {
    const riskMetrics: RiskMetrics = {
        riskLevel: "Medium",
        volatility: "Low-Medium",
        description: "Bonds provide steady income with moderate risk. Prices may fluctuate inversely to interest rates."
    };

    return (
        <DashboardShell
            title="Government Bonds"
            defaultRate={5.2}
            riskMetrics={riskMetrics}
        />
    );
}
