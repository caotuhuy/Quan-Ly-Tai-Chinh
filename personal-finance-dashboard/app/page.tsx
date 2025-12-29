import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { DollarSign, Shield, LineChart, Bitcoin } from "lucide-react";

export default function Home() {
  const features = [
    { name: "Savings", icon: DollarSign, href: "/savings", desc: "Low risk, stable returns." },
    { name: "Bonds", icon: Shield, href: "/bonds", desc: "Medium risk, predictable income." },
    { name: "Index Funds", icon: LineChart, href: "/index-funds", desc: "Tracking market performance." },
    { name: "Crypto", icon: Bitcoin, href: "/crypto", desc: "High volatility, high potential." },
  ];

  return (
    <div className="flex flex-col items-center justify-center space-y-8 py-12 text-center">
      <div className="space-y-4">
        <h1 className="text-4xl font-bold tracking-tighter sm:text-5xl">
          Personal Finance Risk Dashboard
        </h1>
        <p className="mx-auto max-w-[600px] text-gray-500 md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed dark:text-gray-400">
          Analyze and visualize potential returns across different asset classes.
        </p>
      </div>
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4 w-full">
        {features.map((feature) => (
          <Link key={feature.name} href={feature.href}>
            <Card className="h-full transition-colors hover:bg-muted/50 cursor-pointer">
              <CardHeader>
                <feature.icon className="h-8 w-8 mb-2 text-primary" />
                <CardTitle>{feature.name}</CardTitle>
                <CardDescription>{feature.desc}</CardDescription>
              </CardHeader>
            </Card>
          </Link>
        ))}
      </div>
    </div>
  );
}
