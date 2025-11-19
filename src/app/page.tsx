"use client"

import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { ArrowRight, Activity, Cpu, Layers, Zap } from "lucide-react"
import { motion } from "framer-motion"

const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1
    }
  }
}

const item = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0 }
}

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen">
      {/* Hero Section */}
      <section className="relative pt-20 pb-32 overflow-hidden">
        <div className="hero-glow top-0 left-1/2 -translate-x-1/2 w-[800px] h-[800px]" />

        <div className="container px-4 mx-auto text-center relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <div className="inline-flex items-center rounded-full border border-primary/20 bg-primary/10 px-3 py-1 text-sm font-medium text-primary mb-6 backdrop-blur-sm">
              <span className="flex h-2 w-2 rounded-full bg-primary mr-2 animate-pulse"></span>
              v1.0 Now Available
            </div>

            <h1 className="text-5xl md:text-7xl font-bold tracking-tight mb-6">
              The Future of <br />
              <span className="gradient-text">Transportation Engineering</span>
            </h1>

            <p className="text-xl text-muted-foreground max-w-2xl mx-auto mb-10 leading-relaxed">
              Advanced simulation, HCM-compliant calculators, and AI-powered analysis tools.
              Built for the next generation of traffic engineers.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <Button size="lg" className="h-12 px-8 text-lg rounded-full shadow-lg shadow-primary/20" asChild>
                <Link href="/tools">
                  Start Engineering <ArrowRight className="ml-2 h-5 w-5" />
                </Link>
              </Button>
              <Button size="lg" variant="outline" className="h-12 px-8 text-lg rounded-full glass-panel hover:bg-white/5" asChild>
                <Link href="/simulation">
                  Launch Simulation
                </Link>
              </Button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Features Grid */}
      <section className="py-24 bg-secondary/30">
        <div className="container px-4 mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold tracking-tight mb-4">Engineering Grade Tools</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Precision tools designed for academic research and professional application.
            </p>
          </div>

          <motion.div
            variants={container}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6"
          >
            <motion.div variants={item}>
              <Card className="glass-panel border-primary/10 h-full hover:border-primary/30 transition-colors">
                <CardHeader>
                  <Activity className="h-10 w-10 text-blue-500 mb-2" />
                  <CardTitle>Traffic Simulation</CardTitle>
                  <CardDescription>Real-time microsimulation</CardDescription>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground">
                    Canvas-based engine with IDM car-following and MOBIL lane-changing models.
                  </p>
                </CardContent>
              </Card>
            </motion.div>

            <motion.div variants={item}>
              <Card className="glass-panel border-primary/10 h-full hover:border-primary/30 transition-colors">
                <CardHeader>
                  <Cpu className="h-10 w-10 text-purple-500 mb-2" />
                  <CardTitle>HCM Calculators</CardTitle>
                  <CardDescription>Standardized Methodologies</CardDescription>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground">
                    Rigorous implementation of HCM 6th/7th Ed. for signals, roundabouts, and freeways.
                  </p>
                </CardContent>
              </Card>
            </motion.div>

            <motion.div variants={item}>
              <Card className="glass-panel border-primary/10 h-full hover:border-primary/30 transition-colors">
                <CardHeader>
                  <Zap className="h-10 w-10 text-amber-500 mb-2" />
                  <CardTitle>AI Assistant</CardTitle>
                  <CardDescription>Smart Engineering Helper</CardDescription>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground">
                    Context-aware AI to assist with parameter selection and result interpretation.
                  </p>
                </CardContent>
              </Card>
            </motion.div>

            <motion.div variants={item}>
              <Card className="glass-panel border-primary/10 h-full hover:border-primary/30 transition-colors">
                <CardHeader>
                  <Layers className="h-10 w-10 text-emerald-500 mb-2" />
                  <CardTitle>Data Analysis</CardTitle>
                  <CardDescription>Statistical Insights</CardDescription>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground">
                    Advanced statistical tools and Excel integration for seamless reporting.
                  </p>
                </CardContent>
              </Card>
            </motion.div>
          </motion.div>
        </div>
      </section>
    </div>
  )
}
