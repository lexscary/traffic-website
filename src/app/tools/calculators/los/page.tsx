"use client"

import * as React from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Button } from "@/components/ui/button"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"

export default function LOSCalculator() {
    // State for inputs (empty by default)
    const [volume, setVolume] = React.useState<string>("")
    const [capacity, setCapacity] = React.useState<string>("")
    const [phf, setPhf] = React.useState<string>("0.92")
    const [laneWidth, setLaneWidth] = React.useState<string>("3.5")

    // State for results
    const [result, setResult] = React.useState<{ los: string, vc: number, adjustedFlow: number } | null>(null)

    const calculateLOS = () => {
        const v = parseFloat(volume)
        const c = parseFloat(capacity)
        const p = parseFloat(phf)

        if (isNaN(v) || isNaN(c) || isNaN(p) || p === 0) return

        // Calculate Adjusted Flow Rate (vp)
        // vp = V / PHF
        const vp = v / p

        const vcRatio = vp / c
        let los = 'A'

        if (vcRatio > 1.0) los = 'F'
        else if (vcRatio > 0.85) los = 'E'
        else if (vcRatio > 0.70) los = 'D'
        else if (vcRatio > 0.50) los = 'C'
        else if (vcRatio > 0.30) los = 'B'

        setResult({ los, vc: vcRatio, adjustedFlow: vp })
    }

    return (
        <div className="container mx-auto py-10 px-4">
            <h1 className="text-3xl font-bold mb-8">Level of Service (LOS) Calculator</h1>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <Card>
                    <CardHeader>
                        <CardTitle>Input Parameters</CardTitle>
                        <CardDescription>Enter traffic and geometric data.</CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-4">
                        <div className="space-y-2">
                            <Label>Hourly Volume (V) [vph]</Label>
                            <Input
                                type="number"
                                value={volume}
                                onChange={(e) => setVolume(e.target.value)}
                                placeholder="e.g. 1200"
                            />
                        </div>
                        <div className="space-y-2">
                            <Label>Capacity (c) [vph]</Label>
                            <Input
                                type="number"
                                value={capacity}
                                onChange={(e) => setCapacity(e.target.value)}
                                placeholder="e.g. 1800"
                            />
                        </div>
                        <div className="grid grid-cols-2 gap-4">
                            <div className="space-y-2">
                                <Label>PHF</Label>
                                <Input
                                    type="number"
                                    value={phf}
                                    onChange={(e) => setPhf(e.target.value)}
                                    step="0.01"
                                    min="0.25"
                                    max="1.00"
                                />
                            </div>
                            <div className="space-y-2">
                                <Label>Lane Width (m)</Label>
                                <Input
                                    type="number"
                                    value={laneWidth}
                                    onChange={(e) => setLaneWidth(e.target.value)}
                                    step="0.1"
                                />
                            </div>
                        </div>
                        <Button onClick={calculateLOS} className="w-full" disabled={!volume || !capacity}>
                            Calculate LOS
                        </Button>
                    </CardContent>
                </Card>

                <Card className="bg-secondary/20">
                    <CardHeader>
                        <CardTitle>Analysis Results</CardTitle>
                    </CardHeader>
                    <CardContent className="flex flex-col items-center justify-center h-[300px]">
                        {result ? (
                            <div className="text-center space-y-6 w-full">
                                <div>
                                    <span className="text-muted-foreground block mb-2">Level of Service</span>
                                    <span className={`text-8xl font-bold ${result.los === 'A' ? 'text-green-500' :
                                            result.los === 'B' ? 'text-green-400' :
                                                result.los === 'C' ? 'text-yellow-400' :
                                                    result.los === 'D' ? 'text-orange-500' :
                                                        'text-red-500'
                                        }`}>
                                        {result.los}
                                    </span>
                                </div>

                                <div className="grid grid-cols-2 gap-4 text-left bg-background/50 p-4 rounded-lg">
                                    <div>
                                        <span className="text-xs text-muted-foreground block">v/c Ratio</span>
                                        <span className="font-mono font-bold text-lg">{result.vc.toFixed(3)}</span>
                                    </div>
                                    <div>
                                        <span className="text-xs text-muted-foreground block">Adjusted Flow (vp)</span>
                                        <span className="font-mono font-bold text-lg">{Math.round(result.adjustedFlow)} <span className="text-xs font-normal">vph</span></span>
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
