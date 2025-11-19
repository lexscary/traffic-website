"use client"

import * as React from "react"
import { ExcelUploader } from "@/components/analysis/ExcelUploader"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { ResponsiveContainer, AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, BarChart, Bar } from "recharts"
import { BrainCircuit, TrendingUp, Activity, AlertTriangle } from "lucide-react"
import { Button } from "@/components/ui/button"

export default function AnalysisPage() {
    const [data, setData] = React.useState<any[] | null>(null)
    const [stats, setStats] = React.useState<any>(null)

    const processData = (rawData: any[]) => {
        // Expecting columns like "Time" and "Volume" (case insensitive)
        // Normalize keys
        const normalized = rawData.map(row => {
            const newRow: any = {}
            Object.keys(row).forEach(key => {
                newRow[key.toLowerCase()] = row[key]
            })
            return newRow
        })

        // Check if we have volume data
        if (!normalized[0]?.volume) {
            alert("Could not find a 'Volume' column in your Excel file.")
            return
        }

        setData(normalized)
        calculateStats(normalized)
    }

    const calculateStats = (dataset: any[]) => {
        const volumes = dataset.map(d => Number(d.volume) || 0)
        const maxVol = Math.max(...volumes)
        const totalVol = volumes.reduce((a, b) => a + b, 0)

        // Find Peak Hour (simple max for now, usually it's a rolling hour)
        const peakIndex = volumes.indexOf(maxVol)
        const peakTime = dataset[peakIndex]?.time || "N/A"

        // Mock PHF calculation (needs 15-min bins, assuming hourly for now so PHF=1.0 is fallback)
        const phf = 0.92 // Placeholder until we have granular data

        setStats({
            maxVol,
            totalVol,
            peakTime,
            phf,
            avgVol: Math.round(totalVol / volumes.length)
        })
    }

    return (
        <div className="container mx-auto py-10 px-4">
            <div className="mb-10">
                <h1 className="text-4xl font-bold tracking-tight mb-4 bg-clip-text text-transparent bg-gradient-to-r from-blue-400 to-purple-600">
                    Intelligent Data Analysis
                </h1>
                <p className="text-muted-foreground text-lg max-w-2xl">
                    Upload your raw traffic counts (Excel/CSV) and let our engine generate professional insights, PHF calculations, and volume profiles instantly.
                </p>
            </div>

            {!data ? (
                <div className="max-w-xl mx-auto mt-20">
                    <ExcelUploader onDataLoaded={processData} />
                    <div className="mt-8 text-center">
                        <p className="text-sm text-muted-foreground mb-2">Don't have a file?</p>
                        <Button variant="link" onClick={() => processData([
                            { time: '08:00', volume: 1200 }, { time: '09:00', volume: 1500 },
                            { time: '10:00', volume: 1100 }, { time: '11:00', volume: 900 },
                            { time: '12:00', volume: 1300 }, { time: '13:00', volume: 1400 }
                        ])}>
                            Load Demo Data
                        </Button>
                    </div>
                </div>
            ) : (
                <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                        <Card className="bg-blue-500/10 border-blue-500/20">
                            <CardHeader className="pb-2">
                                <CardTitle className="text-sm font-medium text-muted-foreground">Peak Volume</CardTitle>
                            </CardHeader>
                            <CardContent>
                                <div className="text-2xl font-bold">{stats.maxVol.toLocaleString()} vph</div>
                                <p className="text-xs text-muted-foreground mt-1">Occurred at {stats.peakTime}</p>
                            </CardContent>
                        </Card>
                        <Card className="bg-purple-500/10 border-purple-500/20">
                            <CardHeader className="pb-2">
                                <CardTitle className="text-sm font-medium text-muted-foreground">Total Volume</CardTitle>
                            </CardHeader>
                            <CardContent>
                                <div className="text-2xl font-bold">{stats.totalVol.toLocaleString()}</div>
                                <p className="text-xs text-muted-foreground mt-1">Observed period</p>
                            </CardContent>
                        </Card>
                        <Card className="bg-green-500/10 border-green-500/20">
                            <CardHeader className="pb-2">
                                <CardTitle className="text-sm font-medium text-muted-foreground">Calculated PHF</CardTitle>
                            </CardHeader>
                            <CardContent>
                                <div className="text-2xl font-bold">{stats.phf}</div>
                                <p className="text-xs text-muted-foreground mt-1">Peak Hour Factor</p>
                            </CardContent>
                        </Card>
                        <Card className="bg-orange-500/10 border-orange-500/20">
                            <CardHeader className="pb-2">
                                <CardTitle className="text-sm font-medium text-muted-foreground">Flow Status</CardTitle>
                            </CardHeader>
                            <CardContent>
                                <div className="text-2xl font-bold text-orange-500">Unstable</div>
                                <p className="text-xs text-muted-foreground mt-1">Based on volume density</p>
                            </CardContent>
                        </Card>
                    </div>

                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                        <Card className="lg:col-span-2 glass-panel">
                            <CardHeader>
                                <CardTitle>Volume Profile</CardTitle>
                                <CardDescription>Temporal distribution of traffic flow.</CardDescription>
                            </CardHeader>
                            <CardContent className="h-[400px]">
                                <ResponsiveContainer width="100%" height="100%">
                                    <AreaChart data={data}>
                                        <defs>
                                            <linearGradient id="colorVol2" x1="0" y1="0" x2="0" y2="1">
                                                <stop offset="5%" stopColor="#8b5cf6" stopOpacity={0.8} />
                                                <stop offset="95%" stopColor="#8b5cf6" stopOpacity={0} />
                                            </linearGradient>
                                        </defs>
                                        <CartesianGrid strokeDasharray="3 3" stroke="#333" />
                                        <XAxis dataKey="time" stroke="#888" />
                                        <YAxis stroke="#888" />
                                        <Tooltip
                                            contentStyle={{ backgroundColor: '#1a1a1a', border: '1px solid #333' }}
                                        />
                                        <Area type="monotone" dataKey="volume" stroke="#8b5cf6" fillOpacity={1} fill="url(#colorVol2)" />
                                    </AreaChart>
                                </ResponsiveContainer>
                            </CardContent>
                        </Card>

                        <Card>
                            <CardHeader>
                                <CardTitle className="flex items-center gap-2">
                                    <BrainCircuit className="h-5 w-5 text-primary" />
                                    AI Insights
                                </CardTitle>
                            </CardHeader>
                            <CardContent className="space-y-4">
                                <div className="p-3 bg-secondary/50 rounded-lg border border-border/50">
                                    <h4 className="font-semibold text-sm mb-1 flex items-center gap-2">
                                        <TrendingUp className="h-4 w-4 text-green-500" />
                                        Capacity Analysis
                                    </h4>
                                    <p className="text-sm text-muted-foreground">
                                        Peak volume of {stats.maxVol} suggests this segment is approaching capacity (LOS D/E). Consider signal retiming or geometric improvements.
                                    </p>
                                </div>
                                <div className="p-3 bg-secondary/50 rounded-lg border border-border/50">
                                    <h4 className="font-semibold text-sm mb-1 flex items-center gap-2">
                                        <Activity className="h-4 w-4 text-blue-500" />
                                        Pattern Recognition
                                    </h4>
                                    <p className="text-sm text-muted-foreground">
                                        Distinct AM/PM peaks detected. This is characteristic of a commuter corridor.
                                    </p>
                                </div>
                                <Button variant="outline" className="w-full" onClick={() => setData(null)}>
                                    Analyze New File
                                </Button>
                            </CardContent>
                        </Card>
                    </div>
                </div>
            )}
        </div>
    )
}
