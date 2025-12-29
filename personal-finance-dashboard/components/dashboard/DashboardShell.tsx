"use client";

import { useState } from "react";
import { RiskMetrics } from "@/lib/types";
import { calculateCompoundInterest, formatCurrency } from "@/lib/calculations";
import { TimeSlider } from "./TimeSlider";
import { ReturnsChart } from "./ReturnsChart";
import { RiskIndicator } from "./RiskIndicator";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

interface DashboardShellProps {
    title: string;
    defaultRate: number;
    riskMetrics: RiskMetrics;
}

export function DashboardShell({ title, defaultRate, riskMetrics }: DashboardShellProps) {
    const [years, setYears] = useState(10);
    const [principal, setPrincipal] = useState(10000);
    const [contribution, setContribution] = useState(500);

    // Recalculate only when inputs change
    // Note: calculateCompoundInterest is fast enough to run on every render for this scale.
    // If optimized, useMemo could be used.
    const data = calculateCompoundInterest(principal, defaultRate, years, contribution);

    return (
        <div className="space-y-6">
            <div className="flex flex-col gap-2">
                <h1 className="text-3xl font-bold tracking-tight">{title}</h1>
                <p className="text-muted-foreground">
                    Analyze potential returns based on risk profiles and time horizons.
                </p>
            </div>

            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
                {/* Risk Metrics */}
                <RiskIndicator metrics={riskMetrics} />

                {/* Inputs */}
                <Card className="col-span-1 lg:col-span-3">
                    <CardHeader>
                        <CardTitle>Investment Parameters</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className="grid gap-6 md:grid-cols-3">
                            <div className="grid gap-2">
                                <Label htmlFor="principal">Initial Investment</Label>
                                <Input
                                    id="principal"
                                    type="number"
                                    value={principal}
                                    onChange={(e) => setPrincipal(Number(e.target.value))}
                                    min={0}
                                />
                            </div>
                            <div className="grid gap-2">
                                <Label htmlFor="contribution">Monthly Contribution</Label>
                                <Input
                                    id="contribution"
                                    type="number"
                                    value={contribution}
                                    onChange={(e) => setContribution(Number(e.target.value))}
                                    min={0}
                                />
                            </div>
                            <div className="grid gap-2">
                                <Label>Time Horizon (Years)</Label>
                                <TimeSlider value={years} onValueChange={setYears} max={40} />
                            </div>
                        </div>
                    </CardContent>
                </Card>
            </div>

            <div className="grid gap-4 md:grid-cols-1">
                <ReturnsChart data={data} />
            </div>
        </div>
    )
}
