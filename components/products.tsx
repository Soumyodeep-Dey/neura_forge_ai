"use client"

import { useState } from "react"
import { Shield, Database, ChevronDown, ChevronUp, Lock, Fingerprint, HardDrive, ShieldAlert, Brain, Cpu, Wrench, BarChart3, Zap, LineChart } from "lucide-react"
import { Button } from "@/components/ui/button"

export function Products() {
    const [showSentinel, setShowSentinel] = useState(false)
    const [showDatabase, setShowDatabase] = useState(false)

    return (
        <section id="products" className="py-24 bg-muted/30">
            <div className="container mx-auto px-6">
                <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
                    {/* Sentinel OS Card */}
                    <div className="product-card group">
                        <div className="product-icon-wrapper bg-accent/10">
                            <Shield className="w-8 h-8 text-accent" />
                        </div>
                        <h3 className="text-2xl font-bold tracking-tight mb-3">Sentinel OS</h3>
                        <p className="product-description">
                            A self-defending operating system built for privacy and trust.
                        </p>
                        <ul className="space-y-3 mb-8">
                            <li className="product-feature">
                                <span className="product-feature-dot" />
                                Hardware-bound security
                            </li>
                            <li className="product-feature">
                                <span className="product-feature-dot" />
                                Encrypted & portable OS
                            </li>
                            <li className="product-feature">
                                <span className="product-feature-dot" />
                                Intrusion-aware protection
                            </li>
                        </ul>
                        <Button
                            variant="ghost"
                            className="product-btn group-hover:text-accent"
                            onClick={() => setShowSentinel(!showSentinel)}
                        >
                            {showSentinel ? "Hide Details" : "View Details"}
                            {showSentinel ? (
                                <ChevronUp className="ml-2 h-4 w-4" />
                            ) : (
                                <ChevronDown className="ml-2 h-4 w-4 transition-transform group-hover:translate-y-0.5" />
                            )}
                        </Button>
                    </div>

                    {/* Intelligent Database Card */}
                    <div className="product-card group">
                        <div className="product-icon-wrapper bg-primary/10">
                            <Database className="w-8 h-8 text-primary" />
                        </div>
                        <h3 className="text-2xl font-bold tracking-tight mb-3">Intelligent Database</h3>
                        <p className="product-description">
                            A smart database that optimizes and heals itself.
                        </p>
                        <ul className="space-y-3 mb-8">
                            <li className="product-feature">
                                <span className="product-feature-dot" />
                                Space-efficient storage
                            </li>
                            <li className="product-feature">
                                <span className="product-feature-dot" />
                                Self-healing architecture
                            </li>
                            <li className="product-feature">
                                <span className="product-feature-dot" />
                                Adaptive performance tuning
                            </li>
                        </ul>
                        <Button
                            variant="ghost"
                            className="product-btn group-hover:text-accent"
                            onClick={() => setShowDatabase(!showDatabase)}
                        >
                            {showDatabase ? "Hide Details" : "View Details"}
                            {showDatabase ? (
                                <ChevronUp className="ml-2 h-4 w-4" />
                            ) : (
                                <ChevronDown className="ml-2 h-4 w-4 transition-transform group-hover:translate-y-0.5" />
                            )}
                        </Button>
                    </div>
                </div>

                {/* Sentinel OS Detailed Section */}
                <div className={`product-detail-section ${showSentinel ? "product-detail-open" : ""}`}>
                    <div className="product-detail-content">
                        <div className="product-detail-header">
                            <Shield className="w-12 h-12 text-accent" />
                            <div>
                                <h2 className="text-3xl md:text-4xl font-bold tracking-tight">Sentinel OS</h2>
                                <p className="text-lg text-muted-foreground mt-2">
                                    Intelligent, portable, and hardware-bound secure operating system
                                </p>
                            </div>
                        </div>

                        <div className="grid md:grid-cols-3 gap-8 mt-12">
                            {/* Problem it solves */}
                            <div className="product-detail-card">
                                <div className="product-detail-icon bg-destructive/10">
                                    <ShieldAlert className="w-6 h-6 text-destructive" />
                                </div>
                                <h3 className="text-xl font-bold mb-3">Problem it solves</h3>
                                <p className="text-muted-foreground leading-relaxed">
                                    Modern OS lack strong identity binding and proactive defense mechanisms,
                                    leaving systems vulnerable to unauthorized access and sophisticated attacks.
                                </p>
                            </div>

                            {/* Core Features */}
                            <div className="product-detail-card">
                                <div className="product-detail-icon bg-accent/10">
                                    <Lock className="w-6 h-6 text-accent" />
                                </div>
                                <h3 className="text-xl font-bold mb-3">Core Features</h3>
                                <ul className="space-y-2">
                                    <li className="product-detail-feature">
                                        <HardDrive className="w-4 h-4 text-accent" />
                                        Hardware-locked boot
                                    </li>
                                    <li className="product-detail-feature">
                                        <Fingerprint className="w-4 h-4 text-accent" />
                                        Multi-factor USB authentication
                                    </li>
                                    <li className="product-detail-feature">
                                        <Lock className="w-4 h-4 text-accent" />
                                        Encrypted file system
                                    </li>
                                    <li className="product-detail-feature">
                                        <ShieldAlert className="w-4 h-4 text-accent" />
                                        Intrusion detection & self-defense
                                    </li>
                                </ul>
                            </div>

                            {/* Future Vision */}
                            <div className="product-detail-card">
                                <div className="product-detail-icon bg-primary/10">
                                    <Brain className="w-6 h-6 text-primary" />
                                </div>
                                <h3 className="text-xl font-bold mb-3">Future Vision</h3>
                                <p className="text-muted-foreground leading-relaxed">
                                    AI-assisted security behavior & autonomous defense systems that learn,
                                    adapt, and protect without human intervention.
                                </p>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Intelligent Database Detailed Section */}
                <div className={`product-detail-section ${showDatabase ? "product-detail-open" : ""}`}>
                    <div className="product-detail-content">
                        <div className="product-detail-header">
                            <Database className="w-12 h-12 text-primary" />
                            <div>
                                <h2 className="text-3xl md:text-4xl font-bold tracking-tight">Intelligent Database System</h2>
                                <p className="text-lg text-muted-foreground mt-2">
                                    A database that learns, heals, and evolves
                                </p>
                            </div>
                        </div>

                        <div className="grid md:grid-cols-3 gap-8 mt-12">
                            {/* Problem it solves */}
                            <div className="product-detail-card">
                                <div className="product-detail-icon bg-destructive/10">
                                    <Cpu className="w-6 h-6 text-destructive" />
                                </div>
                                <h3 className="text-xl font-bold mb-3">Problem it solves</h3>
                                <p className="text-muted-foreground leading-relaxed">
                                    Traditional databases are static and human-dependent, requiring constant
                                    manual optimization and unable to adapt to changing workloads.
                                </p>
                            </div>

                            {/* Core Features */}
                            <div className="product-detail-card">
                                <div className="product-detail-icon bg-accent/10">
                                    <Wrench className="w-6 h-6 text-accent" />
                                </div>
                                <h3 className="text-xl font-bold mb-3">Core Features</h3>
                                <ul className="space-y-2">
                                    <li className="product-detail-feature">
                                        <HardDrive className="w-4 h-4 text-accent" />
                                        Smart compression
                                    </li>
                                    <li className="product-detail-feature">
                                        <Wrench className="w-4 h-4 text-accent" />
                                        Self-healing mechanisms
                                    </li>
                                    <li className="product-detail-feature">
                                        <BarChart3 className="w-4 h-4 text-accent" />
                                        Adaptive indexing
                                    </li>
                                    <li className="product-detail-feature">
                                        <Zap className="w-4 h-4 text-accent" />
                                        Predictive caching
                                    </li>
                                </ul>
                            </div>

                            {/* Use Cases */}
                            <div className="product-detail-card">
                                <div className="product-detail-icon bg-primary/10">
                                    <LineChart className="w-6 h-6 text-primary" />
                                </div>
                                <h3 className="text-xl font-bold mb-3">Use Cases</h3>
                                <p className="text-muted-foreground leading-relaxed">
                                    Analytics platforms, AI/ML pipelines, high-scale distributed systems,
                                    and enterprise applications requiring real-time performance.
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    )
}
