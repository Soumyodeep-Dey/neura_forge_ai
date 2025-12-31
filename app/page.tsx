import { Navbar } from "@/components/navbar"
import { Hero } from "@/components/hero"
import { Products } from "@/components/products"
import { Services } from "@/components/services"
import { WhyUs } from "@/components/why-us"
import { Contact } from "@/components/contact"

export default function LandingPage() {
  return (
    <main className="min-h-screen flex flex-col">
      <Navbar />
      <Hero />
      <Products />
      <Services />

      {/* Industries Section */}
      <section id="industries" className="py-24 bg-background">
        <div className="container mx-auto px-6">
          <h2 className="text-sm font-semibold tracking-widest uppercase text-muted-foreground mb-12">
            Target Verticals
          </h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {["Operations Analytics", "Sales & Marketing Insights", "Financial Forecasting", "Customer Behavior"].map(
              (industry, i) => (
                <div key={i} className="p-6 border rounded-lg hover:border-accent transition-colors">
                  <h3 className="font-semibold text-lg">{industry}</h3>
                </div>
              ),
            )}
          </div>
        </div>
      </section>

      <WhyUs />

      {/* Process Section */}
      <section id="process" className="py-24 bg-muted/20 border-t">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-semibold tracking-tight">A Structured Methodology</h2>
          </div>
          <div className="grid md:grid-cols-4 gap-12 text-center">
            {[
              { step: "01", title: "Share Data", text: "Secure ingestion of existing datasets." },
              { step: "02", title: "Clean & Model", text: "Rigorous preparation and ML architecture." },
              { step: "03", title: "Generate Insights", text: "Discovery of actionable patterns." },
              { step: "04", title: "Recommendations", text: "Delivery of strategic business paths." },
            ].map((item, i) => (
              <div key={i} className="relative">
                <span className="text-4xl font-mono opacity-10 font-bold block mb-4">{item.step}</span>
                <h4 className="font-semibold mb-2">{item.title}</h4>
                <p className="text-sm text-muted-foreground">{item.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Contact />

      <footer className="py-12 border-t">
        <div className="container mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-6">
          <span className="text-lg font-semibold tracking-tight">NeuraForge AI</span>
          <div className="flex gap-8 text-sm text-muted-foreground">
            <a href="#" className="hover:text-foreground">
              Privacy Policy
            </a>
            <a href="#" className="hover:text-foreground">
              Terms of Service
            </a>
            <a href="#" className="hover:text-foreground">
              Contact
            </a>
          </div>
          <p className="text-sm text-muted-foreground">© 2025 NeuraForge AI. All rights reserved.</p>
        </div>
      </footer>
    </main>
  )
}
