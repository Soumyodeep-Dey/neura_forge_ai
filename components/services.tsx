import { Database, Cpu, Search, Sparkles } from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

const services = [
  {
    title: "Data Preparation",
    description: "Systematic refinement of legacy systems to ensure high-fidelity model inputs.",
    icon: Database,
    color: "bg-blue-50 text-blue-600",
  },
  {
    title: "ML Development",
    description: "Custom model architectures tailored to specific institutional constraints.",
    icon: Cpu,
    color: "bg-indigo-50 text-indigo-600",
  },
  {
    title: "Pattern Discovery",
    description: "Uncovering non-obvious correlations that drive alpha and operational efficiency.",
    icon: Search,
    color: "bg-cyan-50 text-cyan-600",
  },
]

export function Services() {
  return (
    <section id="solutions" className="py-32 bg-secondary/30 border-y">
      <div className="container mx-auto px-6">
        <div className="text-center mb-24">
          <div className="inline-flex items-center gap-2 text-accent font-bold tracking-widest uppercase text-xs mb-4">
            <Sparkles className="h-4 w-4" /> Solutions
          </div>
          <h2 className="text-4xl md:text-5xl font-bold tracking-tight">Practical AI for Operations</h2>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {services.map((service, i) => (
            <Card
              key={i}
              className="border-none shadow-none bg-background group hover:bg-background/80 transition-all duration-300"
            >
              <CardHeader className="pt-10 px-8 pb-4">
                <div
                  className={`w-14 h-14 rounded-2xl flex items-center justify-center mb-6 transition-transform group-hover:scale-110 ${service.color}`}
                >
                  <service.icon className="h-7 w-7" />
                </div>
                <CardTitle className="text-2xl font-bold">{service.title}</CardTitle>
              </CardHeader>
              <CardContent className="px-8 pb-10">
                <p className="text-muted-foreground leading-relaxed text-lg">{service.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
