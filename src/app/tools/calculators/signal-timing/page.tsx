"use client"

import * as React from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Button } from "@/components/ui/button"
import { calculateWebster, SignalInput } from "@/lib/hcm/signalized"
import { Plus, Trash2, Play } from "lucide-react"

export default function SignalTimingCalculator() {
    const [phases, setPhases] = React.useState([
        { flow: 800, saturationFlow: 1800, lostTime: 4 },
        { flow: 600, saturationFlow: 1800, lostTime: 4 }
    ])
    const [result, setResult] = React.useState<any>(null)

    const handleCalculate = () => {
        const input: SignalInput = {
            phases,
            yellowTime: 3,
            allRedTime: 1
        }
        const res = calculateWebster(input)
        setResult(res)
    }

    const addPhase = () => {
        setPhases([...phases, { flow: 500, saturationFlow: 1800, lostTime: 4 }])
    }

    const removePhase = (index: number) => {
        if (phases.length > 1) {
            setPhases(phases.filter((_, i) => i !== index))
        }
    }

    const updatePhase = (index: number, field: string, value: number) => {
        const newPhases = [...phases]
        newPhases[index] = { ...newPhases[index], [field]: value }
        setPhases(newPhases)
    }

    return (
        <div className="container mx-auto py-10 px-4">
            <h1 className="text-3xl font-bold mb-8">Signal Timing Calculator (Webster's Method)</h1>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                <div className="lg:col-span-2 space-y-6">
                    <Card>
                        <CardHeader>
                            <CardTitle>Phase Parameters</CardTitle>
                            <CardDescription>Enter critical lane group data for each phase.</CardDescription>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            {phases.map((phase, index) => (
                                <div key={index} className="grid grid-cols-1 sm:grid-cols-4 gap-4 items-end border-b border-border/50 pb-4 last:border-0">
                                    <div className="space-y-2">
                                        <Label>Phase {index + 1} Flow (v)</Label>
                                        <Input
                                            type="number"
                                            value={phase.flow}
                                            onChange={(e) => updatePhase(index, 'flow', Number(e.target.value))}
                                        />
                                    </div>
                                    <div className="space-y-2">
                                        <Label>Sat. Flow (s)</Label>
                                        <Input
                                            type="number"
                                            value={phase.saturationFlow}
                                            onChange={(e) => updatePhase(index, 'saturationFlow', Number(e.target.value))}
                                        />
                                    </div>
                                    <div className="space-y-2">
                                        <Label>Lost Time (l)</Label>
                                        <Input
                                            type="number"
                                            value={phase.lostTime}
                                            onChange={(e) => updatePhase(index, 'lostTime', Number(e.target.value))}
                                        />
                                    </div>
                                    <Button variant="ghost" size="icon" onClick={() => removePhase(index)} disabled={phases.length <= 1}>
                                        <Trash2 className="h-4 w-4 text-destructive" />
                                    </Button>
                                </div>
                            ))}
                            <Button variant="outline" onClick={addPhase} className="w-full mt-4">
                                <Plus className="h-4 w-4 mr-2" /> Add Phase
                            </Button>
                        </CardContent>
                    </Card>
                </div>

                <div className="space-y-6">
                    <Card className="bg-secondary/20 border-primary/20">
                        <CardHeader>
                            <CardTitle>Results</CardTitle>
                        </CardHeader>
                        <CardContent>
                            <Button size="lg" className="w-full mb-6" onClick={handleCalculate}>
                                <Play className="h-4 w-4 mr-2" /> Calculate
                            </Button>

                            {result && (
                                <div className="space-y-4 animate-in fade-in slide-in-from-bottom-4 duration-500">
                                    <div className="flex justify-between items-center p-3 bg-background/50 rounded-lg border border-border/50">
                                        <span className="text-muted-foreground">Optimal Cycle (C)</span>
                                        <span className="text-2xl font-bold text-primary">{result.cycleLength}s</span>
                                    </div>
                                    <div className="flex justify-between items-center p-3 bg-background/50 rounded-lg border border-border/50">
                                        <span className="text-muted-foreground">Critical Y Value</span>
                                        <span className="text-xl font-mono">{result.criticalY.toFixed(3)}</span>
                                    </div>

                                    <div className="space-y-2 mt-4">
                                        <Label>Green Time Allocation</Label>
                                        {result.greenTimes.map((g: number, i: number) => (
                                            <div key={i} className="flex justify-between text-sm">
                                                <span>Phase {i + 1}</span>
                                                <span className="font-mono">{g}s</span>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            )}
                        </CardContent>
                    </Card>
                </div>
            </div>
        </div>
    )
}
