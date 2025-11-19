import Link from "next/link"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Calculator, ArrowRight } from "lucide-react"

const tools = [
    {
        title: "Signal Timing (Webster)",
        description: "Calculate optimal cycle length and green splits using Webster's method.",
        href: "/tools/calculators/signal-timing",
        category: "Traffic Operations"
    },
    {
        title: "Level of Service (LOS)",
        description: "Determine LOS for signalized and unsignalized intersections.",
        href: "/tools/calculators/los",
        category: "Capacity Analysis"
    },
    {
        title: "Stopping Sight Distance",
        description: "Calculate required SSD for vertical and horizontal curves.",
        href: "/tools/calculators/ssd",
        category: "Geometric Design"
    }
]

export default function ToolsPage() {
    return (
        <div className="container mx-auto py-10 px-4">
            <div className="mb-10">
                <h1 className="text-4xl font-bold tracking-tight mb-4">Engineering Tools</h1>
                <p className="text-muted-foreground text-lg max-w-2xl">
                    A collection of HCM-compliant calculators and analysis tools for transportation professionals.
                </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {tools.map((tool) => (
                    <Link key={tool.title} href={tool.href} className="group">
                        <Card className="h-full transition-all hover:border-primary/50 hover:shadow-lg hover:-translate-y-1">
                            <CardHeader>
                                <div className="flex justify-between items-start mb-2">
                                    <div className="p-2 bg-primary/10 rounded-lg text-primary">
                                        <Calculator className="h-6 w-6" />
                                    </div>
                                    <ArrowRight className="h-5 w-5 text-muted-foreground opacity-0 group-hover:opacity-100 transition-opacity" />
                                </div>
                                <CardTitle>{tool.title}</CardTitle>
                                <CardDescription>{tool.category}</CardDescription>
                            </CardHeader>
                            <CardContent>
                                <p className="text-sm text-muted-foreground">
                                    {tool.description}
                                </p>
                            </CardContent>
                        </Card>
                    </Link>
                ))}
            </div>
        </div>
    )
}
