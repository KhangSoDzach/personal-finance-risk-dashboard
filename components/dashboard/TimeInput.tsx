"use client"

import { Slider } from "@/components/ui/slider"
// import { Label } from "@/components/ui/label"
// shadcn doesn't install label by default with just 'slider', usually suggests it. I'll use simple <label>.

interface TimeInputProps {
    years: number;
    onChange: (value: number) => void;
}

export function TimeInput({ years, onChange }: TimeInputProps) {
    return (
        <div className="grid gap-4 py-4">
            <div className="flex items-center justify-between">
                <label htmlFor="time-horizon" className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70">
                    Time Horizon
                </label>
                <span className="text-sm font-bold text-muted-foreground">
                    {years} {years === 1 ? 'Year' : 'Years'}
                </span>
            </div>
            <Slider
                id="time-horizon"
                min={1}
                max={40}
                step={1}
                value={[years]}
                onValueChange={(val) => onChange(val[0])}
                className="[&_[role=slider]]:h-4 [&_[role=slider]]:w-4"
                aria-label="Time Horizon Slider"
            />
            <div className="flex justify-between text-xs text-muted-foreground">
                <span>1 Year</span>
                <span>40 Years</span>
            </div>
        </div>
    )
}
