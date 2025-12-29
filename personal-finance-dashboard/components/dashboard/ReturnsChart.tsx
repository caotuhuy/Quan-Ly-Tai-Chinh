"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { ProjectionPoint } from "@/lib/types"
import { formatCurrency } from "@/lib/calculations"
import { Area, AreaChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts"

interface ReturnsChartProps {
    data: ProjectionPoint[];
}

export function ReturnsChart({ data }: ReturnsChartProps) {
    const finalAmount = data.length > 0 ? data[data.length - 1].amount : 0;
    const initialAmount = data.length > 0 ? data[0].amount : 0;
    const growth = finalAmount - initialAmount;
    const growthPercentage = initialAmount > 0
        ? ((growth / initialAmount) * 100).toFixed(1)
        : '0.0';

    return (
        <Card className="col-span-2 border-none bg-background/50 backdrop-blur-xl shadow-2xl">
            <CardHeader>
                <CardTitle className="text-xl font-light tracking-wide text-muted-foreground/80">Projected Returns</CardTitle>
                <div className="flex items-center gap-2 text-2xl font-bold tracking-tighter">
                    <span className="text-primary drop-shadow-[0_0_8px_rgba(16,185,129,0.5)]">
                        + {formatCurrency(growth)}
                    </span>
                    <span className="text-sm font-medium text-muted-foreground">
                        ({growthPercentage}%)
                    </span>
                </div>
            </CardHeader>
            <CardContent className="pl-0 pb-2">
                <div className="h-[300px] w-full">
                    <ResponsiveContainer width="100%" height="100%">
                        <AreaChart data={data} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
                            <defs>
                                <linearGradient id="colorAmount" x1="0" y1="0" x2="0" y2="1">
                                    <stop offset="5%" stopColor="hsl(var(--primary))" stopOpacity={0.4} />
                                    <stop offset="95%" stopColor="hsl(var(--primary))" stopOpacity={0} />
                                </linearGradient>
                            </defs>
                            <CartesianGrid strokeDasharray="3 3" className="stroke-muted/20" vertical={false} />
                            <XAxis
                                dataKey="year"
                                className="text-xs text-muted-foreground"
                                tickLine={false}
                                axisLine={false}
                                tickFormatter={(value) => `Y${value}`}
                                dy={10}
                            />
                            <YAxis
                                className="text-xs text-muted-foreground"
                                tickLine={false}
                                axisLine={false}
                                tickFormatter={(value) => `$${value / 1000}k`}
                                dx={-10}
                            />
                            <Tooltip
                                contentStyle={{
                                    backgroundColor: 'rgba(20, 20, 30, 0.8)',
                                    borderColor: 'rgba(255, 255, 255, 0.1)',
                                    backdropFilter: 'blur(10px)',
                                    borderRadius: '12px',
                                    color: 'white',
                                    boxShadow: '0 4px 20px rgba(0, 0, 0, 0.5)'
                                }}
                                itemStyle={{ color: 'hsl(var(--primary))' }}
                                formatter={(value: number | undefined) => [formatCurrency(value || 0), "Value"]}
                            />
                            <Area
                                type="monotone"
                                dataKey="amount"
                                stroke="hsl(var(--primary))"
                                strokeWidth={3}
                                fillOpacity={1}
                                fill="url(#colorAmount)"
                                animationDuration={1500}
                            />
                        </AreaChart>
                    </ResponsiveContainer>
                </div>
            </CardContent>
        </Card>
    )
}
