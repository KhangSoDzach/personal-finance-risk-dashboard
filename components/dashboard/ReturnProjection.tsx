"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { ProjectionResult, formatCurrency } from "@/lib/calculations"
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, AreaChart, Area } from 'recharts'
import { useTheme } from "next-themes"

interface ReturnProjectionProps {
    data: ProjectionResult[];
    annualRate: number;
}

export function ReturnProjection({ data, annualRate }: ReturnProjectionProps) {
    const { theme } = useTheme()
    const finalValue = data[data.length - 1].value;
    const totalReturn = finalValue - data[0].invested;
    const roi = ((totalReturn / data[0].invested) * 100).toFixed(0);

    return (
        <Card className="col-span-2">
            <CardHeader>
                <CardTitle>Projected Returns</CardTitle>
                <div className="flex items-baseline gap-2">
                    <span className="text-3xl font-bold">{formatCurrency(finalValue)}</span>
                    <span className="text-sm font-medium text-emerald-500">+{roi}% ROI</span>
                </div>
            </CardHeader>
            <CardContent className="h-[300px] w-full">
                <ResponsiveContainer width="100%" height="100%">
                    <AreaChart data={data}>
                        <defs>
                            <linearGradient id="colorValue" x1="0" y1="0" x2="0" y2="1">
                                <stop offset="5%" stopColor="#10b981" stopOpacity={0.3} />
                                <stop offset="95%" stopColor="#10b981" stopOpacity={0} />
                            </linearGradient>
                        </defs>
                        <CartesianGrid strokeDasharray="3 3" opacity={0.2} vertical={false} />
                        <XAxis
                            dataKey="year"
                            tickLine={false}
                            axisLine={false}
                            tick={{ fontSize: 12, fill: 'var(--muted-foreground)' }}
                            tickFormatter={(value) => `Y${value}`}
                        />
                        <YAxis
                            hide={true}
                        />
                        <Tooltip
                            contentStyle={{
                                backgroundColor: 'var(--popover)',
                                borderColor: 'var(--border)',
                                borderRadius: '8px',
                                color: 'var(--popover-foreground)'
                            }}
                            formatter={(value: any) => [formatCurrency(value), "Value"]}
                            labelFormatter={(label) => `Year ${label}`}
                        />
                        <Area
                            type="monotone"
                            dataKey="value"
                            stroke="#10b981"
                            strokeWidth={2}
                            fillOpacity={1}
                            fill="url(#colorValue)"
                        />
                    </AreaChart>
                </ResponsiveContainer>
                <div className="mt-2 text-center text-xs text-muted-foreground">
                    Projected at {(annualRate * 100).toFixed(1)}% annual return
                </div>
            </CardContent>
        </Card>
    )
}
