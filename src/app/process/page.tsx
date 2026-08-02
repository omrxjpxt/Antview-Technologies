import { Navbar } from "@/components/layout/Navbar"
import { Footer } from "@/components/layout/Footer"
import { FadeIn } from "@/components/motion/FadeIn"
import { Reveal } from "@/components/motion/Reveal"

export default function Process() {
  const steps = [
    { title: "Discovery", desc: "Deep architectural review and requirement synthesis. We map the entire problem space before writing code." },
    { title: "Wireframing & UI Design", desc: "Awwwards-level visual design and user experience mapping using Figma and high-fidelity prototypes." },
    { title: "Architecture", desc: "System design, database schemas, cloud infrastructure provisioning, and security audits." },
    { title: "Development", desc: "Iterative sprints delivering deterministic, typed, and scalable code in Next.js, Go, or Python." },
    { title: "Testing", desc: "Unit, integration, and end-to-end testing alongside automated CI/CD pipelines." },
    { title: "Deployment", desc: "Zero-downtime blue/green deployments to highly available cloud clusters." },
  ]

  return (
    <>
      <Navbar />
      <main className="flex min-h-screen flex-col overflow-hidden pt-32">
        <section className="py-24 border-b border-white/5 bg-white/[0.01]">
          <div className="max-w-[1440px] mx-auto px-6 md:px-12 xl:px-24">
            <Reveal>
              <h1 className="text-5xl md:text-8xl font-display font-bold tracking-tighter mb-8">
                The <span className="text-gradient">Methodology.</span>
              </h1>
            </Reveal>
            <FadeIn delay={0.2}>
              <p className="text-xl md:text-2xl text-muted-foreground max-w-3xl">
                Our engineering process is rigorous, deterministic, and optimized for zero-defect delivery. We leave nothing to chance.
              </p>
            </FadeIn>
          </div>
        </section>

        <section className="py-32">
          <div className="max-w-[1440px] mx-auto px-6 md:px-12 xl:px-24">
            <div className="relative border-l border-white/10 pl-8 md:pl-16 ml-4 md:ml-8 space-y-24">
              {steps.map((step, i) => (
                <FadeIn key={i} delay={0.1 * i} className="relative">
                  {/* Timeline dot */}
                  <div className="absolute w-4 h-4 bg-brand-electric rounded-full -left-[41px] md:-left-[73px] top-2 ring-4 ring-background shadow-[0_0_15px_rgba(0,102,255,0.5)]"></div>
                  
                  <div className="flex flex-col md:flex-row gap-8 md:gap-16">
                    <div className="md:w-1/3">
                      <div className="text-6xl font-display font-bold text-white/5 mb-4 leading-none">0{i+1}</div>
                      <h3 className="text-3xl font-display font-bold text-white">{step.title}</h3>
                    </div>
                    <div className="md:w-2/3 md:pt-16">
                      <p className="text-xl text-muted-foreground">{step.desc}</p>
                    </div>
                  </div>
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
