"use client"

import * as React from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { TrendingUp, Briefcase, GraduationCap, LineChart, Map, Server } from "lucide-react"

export default function CareerPage() {
    return (
        <div className="container mx-auto py-10 px-4">
            <div className="text-center mb-16">
                <h1 className="text-5xl font-bold tracking-tight mb-6 bg-clip-text text-transparent bg-gradient-to-r from-green-400 to-blue-600">
                    Engineering Career Pathways
                </h1>
                <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
                    Leverage data-driven insights to navigate your future in Transportation Engineering.
                    Based on current industry trends and Toronto Open Data analysis.
                </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
                {/* Path 1: Data Scientist */}
                <Card className="relative overflow-hidden group hover:border-primary/50 transition-colors">
                    <div className="absolute inset-0 bg-gradient-to-br from-blue-500/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                    <CardHeader>
                        <div className="p-3 bg-blue-500/20 w-fit rounded-xl mb-4">
                            <Server className="h-8 w-8 text-blue-400" />
                        </div>
                        <CardTitle className="text-2xl">Transportation Data Scientist</CardTitle>
                        <CardDescription>High Demand • Avg. Salary: $95k - $140k</CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-4">
                        <p className="text-sm text-muted-foreground">
                            With the explosion of Open Data (like the Toronto datasets used here), cities need engineers who can code (Python/R) and analyze massive datasets.
                        </p>
                        <div className="flex flex-wrap gap-2">
                            <Badge variant="secondary">Python</Badge>
                            <Badge variant="secondary">SQL</Badge>
                            <Badge variant="secondary">Machine Learning</Badge>
                        </div>
                        <Button className="w-full mt-4" variant="outline">View Learning Path</Button>
                    </CardContent>
                </Card>

                {/* Path 2: Traffic Operations */}
                <Card className="relative overflow-hidden group hover:border-primary/50 transition-colors">
                    <div className="absolute inset-0 bg-gradient-to-br from-green-500/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                    <CardHeader>
                        <div className="p-3 bg-green-500/20 w-fit rounded-xl mb-4">
                            <LineChart className="h-8 w-8 text-green-400" />
                        </div>
                        <CardTitle className="text-2xl">Traffic Operations Engineer</CardTitle>
                        <CardDescription>Steady Growth • Avg. Salary: $85k - $120k</CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-4">
                        <p className="text-sm text-muted-foreground">
                            Focus on optimizing signal timing (like our Webster's calculator) and managing daily flow. Critical for reducing congestion in growing metros.
                        </p>
                        <div className="flex flex-wrap gap-2">
                            <Badge variant="secondary">Synchro</Badge>
                            <Badge variant="secondary">VISSIM</Badge>
                            <Badge variant="secondary">HCM 2010/6th</Badge>
                        </div>
                        <Button className="w-full mt-4" variant="outline">View Learning Path</Button>
                    </CardContent>
                </Card>

                {/* Path 3: Planner */}
                <Card className="relative overflow-hidden group hover:border-primary/50 transition-colors">
                    <div className="absolute inset-0 bg-gradient-to-br from-purple-500/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                    <CardHeader>
                        <div className="p-3 bg-purple-500/20 w-fit rounded-xl mb-4">
                            <Map className="h-8 w-8 text-purple-400" />
                        </div>
                        <CardTitle className="text-2xl">Transportation Planner</CardTitle>
                        <CardDescription>Strategic Role • Avg. Salary: $80k - $115k</CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-4">
                        <p className="text-sm text-muted-foreground">
                            Design the future of transit and active transportation. Uses GIS and demographic data to plan long-term infrastructure.
                        </p>
                        <div className="flex flex-wrap gap-2">
                            <Badge variant="secondary">GIS</Badge>
                            <Badge variant="secondary">Policy</Badge>
                            <Badge variant="secondary">Public Engagement</Badge>
                        </div>
                        <Button className="w-full mt-4" variant="outline">View Learning Path</Button>
                    </CardContent>
                </Card>
            </div>

            <Card className="bg-secondary/20 border-none">
                <CardContent className="p-8 flex flex-col md:flex-row items-center justify-between gap-8">
                    <div className="space-y-4">
                        <h3 className="text-2xl font-bold flex items-center gap-2">
                            <GraduationCap className="h-6 w-6 text-primary" />
                            Upskill with Our Tools
                        </h3>
                        <p className="text-muted-foreground max-w-xl">
                            Mastering the tools on this website (Signal Timing, LOS Analysis, Simulation) gives you a head start in any of these careers. We bridge the gap between theory and practice.
                        </p>
                    </div>
                    <Button size="lg" className="bg-primary text-primary-foreground hover:bg-primary/90">
                        Start Learning Now
                    </Button>
                </CardContent>
            </Card>
        </div>
    )
}
