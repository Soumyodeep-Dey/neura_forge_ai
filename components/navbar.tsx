"use client"

import Link from "next/link"
import { Button } from "@/components/ui/button"

export function Navbar() {
  return (
    <nav className="fixed top-0 w-full border-b bg-background/60 backdrop-blur-xl z-50">
      <div className="container mx-auto px-6 h-20 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2 group">
          <div className="w-8 h-8 rounded bg-primary flex items-center justify-center text-primary-foreground font-bold text-lg group-hover:bg-accent transition-colors">
            N
          </div>
          <span className="text-xl font-bold tracking-tight">NeuraForge</span>
        </Link>
        {/* Integrated Badge and refined navigation layout */}
        <div className="hidden md:flex items-center gap-10">
          <Link
            href="#solutions"
            className="text-sm font-semibold text-muted-foreground hover:text-primary transition-colors"
          >
            Solutions
          </Link>
          <Link
            href="#process"
            className="text-sm font-semibold text-muted-foreground hover:text-primary transition-colors"
          >
            Process
          </Link>
          <Link
            href="#industries"
            className="text-sm font-semibold text-muted-foreground hover:text-primary transition-colors"
          >
            Industries
          </Link>
          <div className="h-4 w-px bg-border" />
          <Link href="#contact">
            <Button variant="primary" size="sm" className="font-bold">
              Request Access
            </Button>
          </Link>
        </div>
      </div>
    </nav>
  )
}
