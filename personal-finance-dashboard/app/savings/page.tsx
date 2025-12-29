import { DashboardShell } from "@/components/dashboard/DashboardShell";
import { RiskMetrics } from "@/lib/types";

export default function SavingsPage() {
    const riskMetrics: RiskMetrics = {
        riskLevel: "Low",
        volatility: "Fixed",
        description: "Savings accounts offer guaranteed returns with minimal risk, but lower long-term growth potential."
    };

    return (
        <DashboardShell
            title="High-Yield Savings"
            defaultRate={4.5}
            riskMetrics={riskMetrics}
        />
    );
}
