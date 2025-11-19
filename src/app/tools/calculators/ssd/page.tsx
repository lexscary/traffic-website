"use client"

import * as React from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Button } from "@/components/ui/button"

export default function SSDCalculator() {
    // State for inputs (empty by default)
    const [speed, setSpeed] = React.useState<string>("")
    const [grade, setGrade] = React.useState<string>("0")
    const [reactionTime, setReactionTime] = React.useState<string>("2.5")
    const [deceleration, setDeceleration] = React.useState<string>("3.4") // m/s^2 (AASHTO default)

    // State for results
    const [result, setResult] = React.useState<{ distance: number, reactionDist: number, brakingDist: number } | null>(null)

    const calculateSSD = () => {
        const v = parseFloat(speed)
        const g = parseFloat(grade) / 100
        const t = parseFloat(reactionTime)
        const a = parseFloat(deceleration)

        if (isNaN(v) || isNaN(g) || isNaN(t) || isNaN(a) || a === 0) return

        // Convert speed to m/s for calculation
        const v_ms = v / 3.6

        // Reaction Distance: dr = v * t
        const dr = v_ms * t

        // Braking Distance: db = v^2 / (2 * (a/g_gravity +/- G))
        // Using AASHTO metric formula: d = 0.278Vt + V^2 / (254 * ((a/9.81) +/- G))
        // Let's stick to the physics first principles for clarity or the simplified metric formula
        // Metric Formula: SSD = 0.278*V*t + V^2 / (254 * ((a/9.81) + G))

        const friction = a / 9.81
        const db = Math.pow(v, 2) / (254 * (friction + g))

        const total = (0.278 * v * t) + db

        setResult({
            distance: Math.ceil(total),
            reactionDist: 0.278 * v * t,
            brakingDist: db
        })
    }

    return (
        <div className="container mx-auto py-10 px-4">
            <h1 className="text-3xl font-bold mb-8">Stopping Sight Distance (SSD)</h1>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <Card>
                    <CardHeader>
                        <CardTitle>Design Parameters</CardTitle>
                        <CardDescription>AASHTO Green Book Methodology.</CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-4">
                        <div className="space-y-2">
                            <Label>Design Speed (km/h)</Label>
                            <Input
                                type="number"
                                value={speed}
                                onChange={(e) => setSpeed(e.target.value)}
                                placeholder="e.g. 60"
                            />
                        </div>
                        <div className="space-y-2">
                            <Label>Grade (%)</Label>
                            <Input
                                type="number"
                                value={grade}
                                onChange={(e) => setGrade(e.target.value)}
                                placeholder="0 for level, -3 for downhill"
                            />
                        </div>
                        <div className="grid grid-cols-2 gap-4">
                            <div className="space-y-2">
                                <Label>Reaction Time (s)</Label>
                                <Input
                                    type="number"
                                    value={reactionTime}
                                    onChange={(e) => setReactionTime(e.target.value)}
                                    step="0.1"
                                />
                            </div>
                            <div className="space-y-2">
                                <Label>Deceleration (m/s²)</Label>
                                <Input
                                    type="number"
                                    value={deceleration}
                                    onChange={(e) => setDeceleration(e.target.value)}
                                    step="0.1"
                                />
                            </div>
                        </div>
                        <Button onClick={calculateSSD} className="w-full" disabled={!speed}>
                            Calculate Distance
                        </Button>
                    </CardContent>
                </Card>

                <Card className="bg-secondary/20">
                    <CardHeader>
                        <CardTitle>Required Distance</CardTitle>
                    </CardHeader>
                    <CardContent className="flex flex-col items-center justify-center h-[300px]">
                        {result ? (
                            <div className="text-center space-y-6 w-full">
                                <div>
                                    <span className="text-muted-foreground block mb-2">Minimum SSD</span>
                                    <span className="text-8xl font-bold text-primary">
                                        {result.distance}m
                                    </span>
                                </div>

                                <div className="grid grid-cols-2 gap-4 text-left bg-background/50 p-4 rounded-lg">
                                    <div>
                                        <span className="text-xs text-muted-foreground block">Reaction Dist.</span>
                                        <span className="font-mono font-bold text-lg">{result.reactionDist.toFixed(1)}m</span>
                                    </div>
                                    <div>
                                        <span className="text-xs text-muted-foreground block">Braking Dist.</span>
                                        <span className="font-mono font-bold text-lg">{result.brakingDist.toFixed(1)}m</span>
                                    </div>
                                </div>
                            </div>
                        ) : (
                            <div className="text-center text-muted-foreground">
                                <p>Enter parameters and click Calculate</p>
                                <p className="text-sm opacity-50 mt-2">Results will appear here</p>
                            </div>
                        )}
                    </CardContent>
                </Card>
            </div>
        </div>
    )
}
