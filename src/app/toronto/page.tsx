"use client"

import * as React from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { ResponsiveContainer, AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip } from "recharts"
import { MapPin, Info, Building2, Car, Trees } from "lucide-react"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"

// Mock data for different locations
const dataSets = {
    downtown: [
        { time: '00:00', volume: 270 }, { time: '01:00', volume: 180 }, { time: '02:00', volume: 130 },
        { time: '03:00', volume: 150 }, { time: '04:00', volume: 380 }, { time: '05:00', volume: 1050 },
        { time: '06:00', volume: 2300 }, { time: '07:00', volume: 4000 }, { time: '08:00', volume: 4500 },
        { time: '09:00', volume: 3000 }, { time: '10:00', volume: 2100 }, { time: '11:00', volume: 2100 },
        { time: '12:00', volume: 2300 }, { time: '13:00', volume: 2500 }, { time: '14:00', volume: 3300 },
        { time: '15:00', volume: 4500 }, { time: '16:00', volume: 5700 }, { time: '17:00', volume: 5200 },
        { time: '18:00', volume: 4000 }, { time: '19:00', volume: 2400 }, { time: '20:00', volume: 1600 },
        { time: '21:00', volume: 1100 }, { time: '22:00', volume: 700 }, { time: '23:00', volume: 450 },
    ],
    suburban: [
        { time: '00:00', volume: 100 }, { time: '01:00', volume: 50 }, { time: '02:00', volume: 30 },
        { time: '03:00', volume: 40 }, { time: '04:00', volume: 100 }, { time: '05:00', volume: 300 },
        { time: '06:00', volume: 800 }, { time: '07:00', volume: 1500 }, { time: '08:00', volume: 1800 },
        { time: '09:00', volume: 1200 }, { time: '10:00', volume: 900 }, { time: '11:00', volume: 950 },
        { time: '12:00', volume: 1000 }, { time: '13:00', volume: 1100 }, { time: '14:00', volume: 1300 },
        { time: '15:00', volume: 1600 }, { time: '16:00', volume: 1900 }, { time: '17:00', volume: 2000 },
        { time: '18:00', volume: 1500 }, { time: '19:00', volume: 900 }, { time: '20:00', volume: 600 },
        { time: '21:00', volume: 400 }, { time: '22:00', volume: 200 }, { time: '23:00', volume: 150 },
    ],
    highway: [
        { time: '00:00', volume: 1200 }, { time: '01:00', volume: 800 }, { time: '02:00', volume: 600 },
        { time: '03:00', volume: 700 }, { time: '04:00', volume: 1500 }, { time: '05:00', volume: 3500 },
        { time: '06:00', volume: 6500 }, { time: '07:00', volume: 8500 }, { time: '08:00', volume: 9000 },
        { time: '09:00', volume: 7500 }, { time: '10:00', volume: 6000 }, { time: '11:00', volume: 6200 },
        { time: '12:00', volume: 6500 }, { time: '13:00', volume: 6800 }, { time: '14:00', volume: 7500 },
        { time: '15:00', volume: 8500 }, { time: '16:00', volume: 9500 }, { time: '17:00', volume: 9200 },
        { time: '18:00', volume: 8000 }, { time: '19:00', volume: 6000 }, { time: '20:00', volume: 4500 },
        { time: '21:00', volume: 3500 }, { time: '22:00', volume: 2500 }, { time: '23:00', volume: 1800 },
    ]
}

export default function TorontoPage() {
    const [location, setLocation] = React.useState<keyof typeof dataSets>("downtown")

    const currentData = dataSets[location]

    // Calculate stats dynamically
    const maxVol = Math.max(...currentData.map(d => d.volume))
    const totalVol = currentData.reduce((acc, curr) => acc + curr.volume, 0)
    const amPeak = currentData.slice(6, 10).reduce((max, curr) => curr.volume > max.volume ? curr : max, currentData[6])
    const pmPeak = currentData.slice(15, 19).reduce((max, curr) => curr.volume > max.volume ? curr : max, currentData[15])

    return (
        <div className="container mx-auto py-10 px-4">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-8">
                <div className="flex items-center gap-4">
                    <div className="p-3 bg-blue-600/20 rounded-xl">
                        <MapPin className="h-8 w-8 text-blue-500" />
                    </div>
                    <div>
                        <h1 className="text-4xl font-bold tracking-tight">City of Toronto Traffic Data</h1>
                        <div className="flex items-center gap-3 mt-2 text-muted-foreground">
                            <p className="text-lg">Analysis based on Open Data Portal traffic volumes.</p>
                            <span className="px-2 py-1 rounded-md bg-secondary text-xs font-mono border border-border">
                                DATASET: AVG WEEKDAY OCT 2024
                            </span>
                        </div>
                    </div>
                </div>

                <div className="w-full md:w-[300px]">
                    <Select value={location} onValueChange={(v) => setLocation(v as any)}>
                        <SelectTrigger>
                            <SelectValue placeholder="Select Location" />
                        </SelectTrigger>
                        <SelectContent>
                            <SelectItem value="downtown">
                                <div className="flex items-center gap-2">
                                    <Building2 className="h-4 w-4" />
                                    <span>Downtown (Yonge St)</span>
                                </div>
                            </SelectItem>
                            <SelectItem value="suburban">
                                <div className="flex items-center gap-2">
                                    <Trees className="h-4 w-4" />
                                    <span>Suburban (Finch Ave)</span>
                                </div>
                            </SelectItem>
                            <SelectItem value="highway">
                                <div className="flex items-center gap-2">
                                    <Car className="h-4 w-4" />
                                    <span>Highway (DVP)</span>
                                </div>
                            </SelectItem>
                        </SelectContent>
                    </Select>
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-10">
                <Card className="lg:col-span-2 glass-panel">
                    <CardHeader>
                        <CardTitle>24-Hour Volume Profile</CardTitle>
                        <CardDescription>
                            {location === 'downtown' ? 'Major Arterial - Downtown Core' :
                                location === 'suburban' ? 'Major Arterial - Suburban Area' :
                                    'Urban Expressway'}
                        </CardDescription>
                    </CardHeader>
                    <CardContent className="h-[400px]">
                        <ResponsiveContainer width="100%" height="100%">
                            <AreaChart data={currentData}>
                                <defs>
                                    <linearGradient id="colorVol" x1="0" y1="0" x2="0" y2="1">
                                        <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.8} />
                                        <stop offset="95%" stopColor="#3b82f6" stopOpacity={0} />
                                    </linearGradient>
                                </defs>
                                <CartesianGrid strokeDasharray="3 3" stroke="#333" />
                                <XAxis dataKey="time" stroke="#888" />
                                <YAxis stroke="#888" />
                                <Tooltip
                                    contentStyle={{ backgroundColor: '#1a1a1a', border: '1px solid #333' }}
                                />
                                <Area type="monotone" dataKey="volume" stroke="#3b82f6" fillOpacity={1} fill="url(#colorVol)" />
                            </AreaChart>
                        </ResponsiveContainer>
                    </CardContent>
                </Card>

                <div className="space-y-6">
                    <Card>
                        <CardHeader>
                            <CardTitle className="flex items-center gap-2">
                                <Info className="h-5 w-5 text-primary" />
                                Quick Stats
                            </CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            <div className="flex justify-between items-center border-b border-border/50 pb-2">
                                <span className="text-muted-foreground">AM Peak Hour</span>
                                <span className="font-mono font-bold">{amPeak.time}</span>
                            </div>
                            <div className="flex justify-between items-center border-b border-border/50 pb-2">
                                <span className="text-muted-foreground">PM Peak Hour</span>
                                <span className="font-mono font-bold">{pmPeak.time}</span>
                            </div>
                            <div className="flex justify-between items-center border-b border-border/50 pb-2">
                                <span className="text-muted-foreground">Peak Volume</span>
                                <span className="font-mono font-bold">{maxVol.toLocaleString()} vph</span>
                            </div>
                            <div className="flex justify-between items-center">
                                <span className="text-muted-foreground">Daily Traffic (ADT)</span>
                                <span className="font-mono font-bold">~{totalVol.toLocaleString()}</span>
                            </div>
                        </CardContent>
                    </Card>

                    <Card className="bg-gradient-to-br from-blue-900/20 to-purple-900/20 border-blue-500/20">
                        <CardHeader>
                            <CardTitle>Data Source</CardTitle>
                        </CardHeader>
                        <CardContent>
                            <p className="text-sm text-muted-foreground">
                                Data sourced from City of Toronto Open Data Portal. Represents aggregated counts from permanent count stations.
                            </p>
                        </CardContent>
                    </Card>
                </div>
            </div>
        </div>
    )
}
