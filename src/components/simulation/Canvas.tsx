"use client"

import * as React from "react"
import { SimulationEngine } from "@/lib/simulation/engine"
import { Button } from "@/components/ui/button"
import { Slider } from "@/components/ui/slider"
import { Label } from "@/components/ui/label"
import { Card, CardContent } from "@/components/ui/card"
import { Play, Pause, RotateCcw, Settings2 } from "lucide-react"

export default function SimulationCanvas() {
    const canvasRef = React.useRef<HTMLCanvasElement>(null)
    const engineRef = React.useRef<SimulationEngine | null>(null)
    const [isPlaying, setIsPlaying] = React.useState(false)

    // Simulation State
    const [targetSpeed, setTargetSpeed] = React.useState(30)
    const [spawnRate, setSpawnRate] = React.useState(0.5)
    const [laneCount, setLaneCount] = React.useState(3)
    const [reactionTime, setReactionTime] = React.useState(1.5)
    const [minGap, setMinGap] = React.useState(2)

    React.useEffect(() => {
        if (canvasRef.current && !engineRef.current) {
            engineRef.current = new SimulationEngine(canvasRef.current)
            // Initial config
            engineRef.current.updateConfig({ targetSpeed, spawnRate, laneCount, reactionTime, minGap })
        }

        return () => {
            engineRef.current?.stop()
        }
    }, [])

    // Update engine when state changes
    React.useEffect(() => {
        if (engineRef.current) {
            engineRef.current.updateConfig({ targetSpeed, spawnRate, laneCount, reactionTime, minGap })
        }
    }, [targetSpeed, spawnRate, laneCount, reactionTime, minGap])

    const togglePlay = () => {
        if (engineRef.current) {
            if (isPlaying) {
                engineRef.current.stop()
            } else {
                engineRef.current.start()
            }
            setIsPlaying(!isPlaying)
        }
    }

    const reset = () => {
        if (engineRef.current) {
            engineRef.current.entities = []
        }
    }

    return (
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6 h-full">
            {/* Controls Panel */}
            <Card className="lg:col-span-1 h-fit glass-panel border-primary/20">
                <CardContent className="p-6 space-y-6">
                    <div className="flex items-center gap-2 mb-4">
                        <Settings2 className="h-5 w-5 text-primary" />
                        <h3 className="font-bold text-lg">Parameters</h3>
                    </div>

                    <div className="space-y-3">
                        <div className="flex justify-between">
                            <Label>Target Speed</Label>
                            <span className="text-xs font-mono text-muted-foreground">{targetSpeed} m/s</span>
                        </div>
                        <Slider
                            value={[targetSpeed]}
                            min={10}
                            max={50}
                            step={1}
                            onValueChange={(v) => setTargetSpeed(v[0])}
                        />
                    </div>

                    <div className="space-y-3">
                        <div className="flex justify-between">
                            <Label>Flow Rate</Label>
                            <span className="text-xs font-mono text-muted-foreground">{(spawnRate * 3600).toFixed(0)} veh/hr</span>
                        </div>
                        <Slider
                            value={[spawnRate]}
                            min={0.1}
                            max={2.0}
                            step={0.1}
                            onValueChange={(v) => setSpawnRate(v[0])}
                        />
                    </div>

                    <div className="space-y-3">
                        <div className="flex justify-between">
                            <Label>Lanes</Label>
                            <span className="text-xs font-mono text-muted-foreground">{laneCount}</span>
                        </div>
                        <Slider
                            value={[laneCount]}
                            min={1}
                            max={5}
                            step={1}
                            onValueChange={(v) => setLaneCount(v[0])}
                        />
                    </div>

                    <div className="space-y-3">
                        <div className="flex justify-between">
                            <Label>Reaction Time (T)</Label>
                            <span className="text-xs font-mono text-muted-foreground">{reactionTime}s</span>
                        </div>
                        <Slider
                            value={[reactionTime]}
                            min={0.5}
                            max={3.0}
                            step={0.1}
                            onValueChange={(v) => setReactionTime(v[0])}
                        />
                    </div>

                    <div className="space-y-3">
                        <div className="flex justify-between">
                            <Label>Min Gap (s0)</Label>
                            <span className="text-xs font-mono text-muted-foreground">{minGap}m</span>
                        </div>
                        <Slider
                            value={[minGap]}
                            min={1}
                            max={10}
                            step={0.5}
                            onValueChange={(v) => setMinGap(v[0])}
                        />
                    </div>

                    <div className="pt-4 flex gap-2">
                        <Button className="flex-1" onClick={togglePlay} variant={isPlaying ? "secondary" : "default"}>
                            {isPlaying ? <><Pause className="h-4 w-4 mr-2" /> Pause</> : <><Play className="h-4 w-4 mr-2" /> Start</>}
                        </Button>
                        <Button variant="outline" size="icon" onClick={reset}>
                            <RotateCcw className="h-4 w-4" />
                        </Button>
                    </div>
                </CardContent>
            </Card>

            {/* Canvas Area */}
            <div className="lg:col-span-3 relative h-[600px] bg-black/90 rounded-xl overflow-hidden border border-border/50 shadow-2xl">
                <canvas
                    ref={canvasRef}
                    className="w-full h-full block"
                />

                <div className="absolute top-6 left-6 p-4 bg-background/80 backdrop-blur-md rounded-lg border border-white/10">
                    <h3 className="font-mono text-xs text-muted-foreground uppercase mb-1">Simulation Status</h3>
                    <div className="flex items-center gap-2">
                        <div className={`w-2 h-2 rounded-full ${isPlaying ? 'bg-green-500 animate-pulse' : 'bg-red-500'}`} />
                        <span className="text-sm font-medium">{isPlaying ? 'Running' : 'Paused'}</span>
                    </div>
                </div>
            </div>
        </div>
    )
}
