"use client"

import SimulationCanvas from "@/components/simulation/Canvas"
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"
import { Info } from "lucide-react"

export default function SimulationPage() {
    return (
        <div className="container mx-auto py-6 h-[calc(100vh-80px)] flex flex-col">
            <div className="mb-6 flex justify-between items-end">
                <div>
                    <h1 className="text-3xl font-bold tracking-tight">Microscopic Traffic Simulation</h1>
                    <p className="text-muted-foreground">
                        Real-time car-following model (IDM) with adjustable parameters.
                    </p>
                </div>
                <div className="max-w-md">
                    <Alert className="bg-yellow-500/10 border-yellow-500/20 text-yellow-500">
                        <Info className="h-4 w-4" />
                        <AlertTitle>Beta Feature</AlertTitle>
                        <AlertDescription>
                            This simulation engine is currently in early development. Significant physics and visual upgrades are coming soon.
                        </AlertDescription>
                    </Alert>
                </div>
            </div>

            <div className="flex-1 min-h-0">
                <SimulationCanvas />
            </div>
        </div>
    )
}
