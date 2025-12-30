import { Check } from "lucide-react"

export function WhyUs() {
  return (
    <section className="py-24">
      <div className="container mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-20 items-center">
          <div>
            <h2 className="text-sm font-semibold tracking-widest uppercase text-muted-foreground mb-4">
              Why NeuraForge AI
            </h2>
            <h3 className="text-4xl font-semibold mb-8 tracking-tight">Built on transparency and technical rigor.</h3>
            <p className="text-lg text-muted-foreground mb-10 leading-relaxed">
              We move beyond the hype to deliver structured, reliable data science. Our team specializes in bridging the
              gap between raw datasets and executive strategy.
            </p>
            <ul className="space-y-4">
              {[
                "Experienced data science practitioners",
                "Structured, transparent development process",
                "Emphasis on data security and reliability",
                "Results focused on business KPIs, not metrics alone",
              ].map((item, i) => (
                <li key={i} className="flex items-center gap-3 text-sm font-medium">
                  <div className="h-5 w-5 rounded-full bg-accent flex items-center justify-center">
                    <Check className="h-3 w-3 text-background" />
                  </div>
                  {item}
                </li>
              ))}
            </ul>
          </div>
          <div className="bg-muted aspect-video rounded-lg flex items-center justify-center border p-8">
            <div className="text-center">
              <p className="text-sm font-mono text-muted-foreground mb-2">// Process validation</p>
              <div className="h-1 w-48 bg-border rounded-full mx-auto overflow-hidden">
                <div className="h-full w-2/3 bg-accent" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
