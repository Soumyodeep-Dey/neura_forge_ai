import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { ChevronRight } from "lucide-react"

export function Hero() {
  return (
    <section className="relative pt-40 pb-24 md:pt-56 md:pb-40 overflow-hidden">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[1000px] h-[600px] bg-accent/5 blur-[120px] rounded-full -z-10" />

      <div className="container mx-auto px-6 text-center">
        <div className="max-w-4xl mx-auto">
          <Badge
            variant="secondary"
            className="mb-8 px-4 py-1.5 text-xs font-bold tracking-wider uppercase border-accent/20"
          >
            <span className="text-accent mr-2">●</span> Announcing Seed Series A Funding
          </Badge>

          <h1 className="text-6xl md:text-8xl font-bold tracking-tighter leading-[0.9] mb-10 text-pretty">
            Fixed Income Intelligence <br />
            <span className="text-accent">for Wealth Platforms.</span>
          </h1>

          <p className="text-xl md:text-2xl text-muted-foreground max-w-3xl mx-auto mb-12 leading-relaxed font-medium">
            Deploy our suite of AI-driven analytics designed for the enterprise. Powering decisions for firms
            representing <span className="text-foreground font-bold">$3T+ in assets.</span>
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
            <Button size="xl" className="rounded-full px-10 text-lg font-bold shadow-lg shadow-accent/20">
              Request Access <ChevronRight className="ml-2 h-5 w-5" />
            </Button>
            <Button variant="ghost" size="xl" className="font-bold text-muted-foreground hover:text-primary">
              View platform overview
            </Button>
          </div>
        </div>
      </div>
    </section>
  )
}
