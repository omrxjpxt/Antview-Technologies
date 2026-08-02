import { Navbar } from "@/components/layout/Navbar"
import { Footer } from "@/components/layout/Footer"
import { FadeIn } from "@/components/motion/FadeIn"
import { Reveal } from "@/components/motion/Reveal"

export default function Industries() {
  const industries = [
    { name: "Healthcare", desc: "HIPAA-compliant data pipelines, telemedicine platforms, and AI diagnostics." },
    { name: "Finance", desc: "High-frequency trading infrastructure, core banking systems, and blockchain ledgers." },
    { name: "Education", desc: "Adaptive learning algorithms and scalable virtual classrooms." },
    { name: "Retail", desc: "Global e-commerce platforms handling millions of concurrent users." },
    { name: "Logistics", desc: "Real-time fleet tracking, AI routing, and supply chain transparency." },
    { name: "Enterprise", desc: "Custom ERPs, HRIS systems, and massive data lakes." },
  ]

  return (
    <>
      <Navbar />
      <main className="flex min-h-screen flex-col overflow-hidden pt-32">
        <section className="py-24 border-b border-white/5 bg-white/[0.01]">
          <div className="max-w-[1440px] mx-auto px-6 md:px-12 xl:px-24">
            <Reveal>
              <h1 className="text-5xl md:text-8xl font-display font-bold tracking-tighter mb-8">
                Vertical <span className="text-gradient">Expertise.</span>
              </h1>
            </Reveal>
            <FadeIn delay={0.2}>
              <p className="text-xl md:text-2xl text-muted-foreground max-w-3xl">
                We engineer domain-specific solutions that respect the unique regulatory, scale, and performance constraints of each industry.
              </p>
            </FadeIn>
          </div>
        </section>

        <section className="py-32">
          <div className="max-w-[1440px] mx-auto px-6 md:px-12 xl:px-24">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-12 gap-y-24">
              {industries.map((ind, i) => (
                <FadeIn key={i} delay={0.1 * i} className="group">
                  <div className="w-full h-[2px] bg-white/10 relative mb-8 group-hover:bg-brand-electric/50 transition-colors">
                    <div className="absolute top-1/2 left-0 w-2 h-2 bg-white -translate-y-1/2 group-hover:bg-brand-electric group-hover:shadow-[0_0_10px_#0066FF] transition-all"></div>
                  </div>
                  <h2 className="text-3xl font-display font-bold text-white mb-4">{ind.name}</h2>
                  <p className="text-muted-foreground">{ind.desc}</p>
                </FadeIn>
              ))}
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}
