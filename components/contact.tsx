import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"

export function Contact() {
  return (
    <section id="contact" className="py-32 bg-primary text-primary-foreground overflow-hidden relative">
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-accent/10 blur-[100px] rounded-full" />

      <div className="container mx-auto px-6 max-w-5xl relative z-10">
        <div className="grid lg:grid-cols-2 gap-24 items-center">
          <div>
            <h2 className="text-5xl md:text-6xl font-bold tracking-tighter mb-8 leading-[1.1]">
              Ready to <span className="text-accent">forge</span> your data?
            </h2>
            <p className="text-xl text-primary-foreground/70 mb-10 leading-relaxed max-w-md">
              Schedule a technical consultation with our engineering team to explore your data's potential.
            </p>
            <div className="flex items-center gap-6">
              <div className="flex -space-x-3">
                {[1, 2, 3].map((i) => (
                  <div
                    key={i}
                    className="w-12 h-12 rounded-full border-2 border-primary bg-secondary flex items-center justify-center overflow-hidden"
                  >
                    <img
                      src={`/professional-.jpg?height=48&width=48&query=professional-${i}`}
                      alt="Team member"
                    />
                  </div>
                ))}
              </div>
              <p className="text-sm font-bold tracking-tight">Talk to our data experts</p>
            </div>
          </div>

          <form className="grid gap-6 p-10 rounded-3xl bg-background text-foreground shadow-2xl">
            <div className="space-y-2">
              <Label htmlFor="name" className="text-xs font-bold uppercase tracking-widest text-muted-foreground">
                Full Name
              </Label>
              <Input
                id="name"
                placeholder="John Doe"
                className="bg-muted/50 border-none h-14 rounded-xl px-6 focus-visible:ring-accent"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="email" className="text-xs font-bold uppercase tracking-widest text-muted-foreground">
                Work Email
              </Label>
              <Input
                id="email"
                type="email"
                placeholder="john@company.com"
                className="bg-muted/50 border-none h-14 rounded-xl px-6 focus-visible:ring-accent"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="message" className="text-xs font-bold uppercase tracking-widest text-muted-foreground">
                Challenge
              </Label>
              <Textarea
                id="message"
                placeholder="Describe your data problem..."
                className="bg-muted/50 border-none min-h-[120px] rounded-xl px-6 py-4 focus-visible:ring-accent"
              />
            </div>
            <Button
              size="lg"
              className="w-full bg-accent hover:bg-accent/90 text-white font-bold h-16 rounded-xl text-lg mt-4"
            >
              Submit Request
            </Button>
          </form>
        </div>
      </div>
    </section>
  )
}
