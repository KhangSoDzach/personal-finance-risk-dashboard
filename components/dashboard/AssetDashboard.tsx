"use client"

import { useState, useMemo } from "react"
import { AssetData } from "@/lib/constants"
import { calculateProjection, formatCurrency } from "@/lib/calculations"
import { TimeInput } from "./TimeInput"
import { RiskVisualizer } from "./RiskVisualizer"
import { ReturnProjection } from "./ReturnProjection"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

interface AssetDashboardProps {
    asset: AssetData;
}

export function AssetDashboard({ asset }: AssetDashboardProps) {
    const [years, setYears] = useState(10);
    const [principal] = useState(10000); // Fixed principal for demo, or could be input

    const projectionData = useMemo(() => {
        return calculateProjection(principal, asset.expectedReturn, years);
    }, [principal, asset.expectedReturn, years]);

    return (
        <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-700">
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                <div>
                    <h1 className="text-3xl font-bold tracking-tight">{asset.name}</h1>
                    <p className="text-muted-foreground">Dashboard</p>
                </div>
                <div className="flex items-center gap-2 bg-secondary/50 px-4 py-2 rounded-lg">
                    <span className="text-sm font-medium">Initial Investment:</span>
                    <span className="font-bold">{formatCurrency(principal)}</span>
                </div>
            </div>

            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                {/* Risk & Inputs */}
                <div className="space-y-6">
                    <RiskVisualizer asset={asset} />

                    <Card>
                        <CardHeader>
                            <CardTitle className="text-sm font-medium">Configuration</CardTitle>
                        </CardHeader>
                        <CardContent>
                            <TimeInput years={years} onChange={setYears} />
                        </CardContent>
                    </Card>
                </div>

                {/* Chart */}
                <ReturnProjection data={projectionData} annualRate={asset.expectedReturn} />
            </div>

            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
                {/* Stats Cards could go here */}
            </div>
        </div>
    )
}
