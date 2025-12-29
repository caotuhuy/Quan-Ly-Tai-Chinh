import { DashboardShell } from "@/components/dashboard/DashboardShell";
import { RiskMetrics } from "@/lib/types";

export default function CryptoPage() {
    const riskMetrics: RiskMetrics = {
        riskLevel: "Very High",
        volatility: "Extreme",
        description: "Cryptocurrencies are highly volatile assets with potential for massive gains or total loss."
    };

    return (
        <DashboardShell
            title="Bitcoin & Crypto"
            defaultRate={15.0}
            riskMetrics={riskMetrics}
        />
    );
}
