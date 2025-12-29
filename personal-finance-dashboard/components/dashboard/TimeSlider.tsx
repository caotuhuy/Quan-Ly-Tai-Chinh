"use client";

import * as React from "react"
import { Slider } from "@/components/ui/slider"
import { Label } from "@/components/ui/label"
import { cn } from "@/lib/utils"

interface TimeSliderProps {
    value: number;
    onValueChange: (value: number) => void;
    min?: number;
    max?: number;
    step?: number;
    className?: string;
}

export function TimeSlider({
    value,
    onValueChange,
    min = 1,
    max = 30,
    step = 1,
    className,
}: TimeSliderProps) {
    return (
        <div className={cn("grid gap-4", className)}>
            <div className="flex items-center justify-between">
                <Label htmlFor="time-horizon" className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70">
                    Time Horizon
                </Label>
                <span className="w-12 rounded-md border border-transparent px-2 py-0.5 text-right text-sm text-muted-foreground hover:border-border">
                    {value} yr{value !== 1 && 's'}
                </span>
            </div>
            <Slider
                id="time-horizon"
                min={min}
                max={max}
                step={step}
                value={[value]}
                onValueChange={(vals) => onValueChange(vals[0])}
                className="[&_[role=slider]]:h-4 [&_[role=slider]]:w-4"
                aria-label="Time Horizon"
            />
        </div>
    )
}
