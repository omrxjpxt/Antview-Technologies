import { Navbar } from "@/components/layout/Navbar"
import { Footer } from "@/components/layout/Footer"
import { FadeIn } from "@/components/motion/FadeIn"
import { Reveal } from "@/components/motion/Reveal"
import { ArrowRight } from "lucide-react"
import { Button } from "@/components/ui/Button"

export default function CaseStudies() {
  const cases = [
    {
      client: "Project Nexus",
      industry: "Fintech",
      title: "Architecting a Core Banking Ledger",
      desc: "We engineered a distributed consensus ledger capable of handling 50,000 transactions per second with absolute cryptographic certainty.",
      metrics: ["10x Throughput", "<1ms Latency", "Zero Data Loss"],
      color: "from-blue-500/20"
    },
    {
      client: "Aura Engine",
      industry: "AI Compute",
      title: "LLM Orchestration Layer",
      desc: "Built a highly available inference gateway that routes millions of LLM requests across diverse GPU clusters based on latency and cost optimization.",
      metrics: ["50M+ Daily Inferences", "40% Cost Reduction", "Auto-scaling"],
      color: "from-purple-500/20"
    }
  ]

  return (
    <>
      <Navbar />
      <main className="flex min-h-screen flex-col overflow-hidden pt-32">
        <section className="py-24 border-b border-white/5 bg-white/[0.01]">
          <div className="max-w-[1440px] mx-auto px-6 md:px-12 xl:px-24">
            <Reveal>
              <h1 className="text-5xl md:text-8xl font-display font-bold tracking-tighter mb-8">
                Selected <span className="text-gradient">Showcases.</span>
              </h1>
            </Reveal>
            <FadeIn delay={0.2}>
              <p className="text-xl md:text-2xl text-muted-foreground max-w-3xl">
                Deep dives into our most complex engineering challenges. Not just what we built, but how we architected it.
              </p>
            </FadeIn>
          </div>
        </section>

        <section className="py-32">
          <div className="max-w-[1440px] mx-auto px-6 md:px-12 xl:px-24 space-y-32">
            {cases.map((project, i) => (
              <div key={i} className="flex flex-col lg:flex-row gap-16">
                <FadeIn delay={0.2} className="w-full lg:w-1/2">
                  <div className="relative aspect-[4/3] rounded-2xl overflow-hidden border border-white/10 group bg-zinc-950">
                    <div className={`absolute inset-0 bg-gradient-to-tr ${project.color} to-transparent opacity-50 mix-blend-overlay z-10 group-hover:opacity-80 transition-opacity duration-700`}></div>
                    <div className="absolute inset-8 border border-white/10 rounded-lg bg-black/50 backdrop-blur z-20 flex items-center justify-center">
                      <span className="text-white/20 font-display font-bold tracking-widest uppercase">Classified UI</span>
                    </div>
                  </div>
                </FadeIn>
                
                <FadeIn delay={0.4} className="w-full lg:w-1/2 flex flex-col justify-center">
                  <div className="flex items-center gap-4 mb-6">
                    <span className="text-sm font-bold tracking-widest uppercase text-brand-electric">{project.industry}</span>
                    <span className="w-1 h-1 rounded-full bg-white/20"></span>
                    <span className="text-sm text-muted-foreground">{project.client}</span>
                  </div>
                  <h2 className="text-4xl font-display font-bold text-white mb-6">{project.title}</h2>
                  <p className="text-lg text-muted-foreground mb-8">{project.desc}</p>
                  
                  <div className="grid grid-cols-3 gap-4 mb-8 pt-8 border-t border-white/10">
                    {project.metrics.map((metric, j) => (
                      <div key={j}>
                        <div className="text-white font-bold mb-1">{metric}</div>
                        <div className="text-xs text-muted-foreground uppercase tracking-wider">Impact</div>
                      </div>
                    ))}
                  </div>
                  
                  <Button variant="outline" className="w-fit group">
                    Read Architecture Review <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
                  </Button>
                </FadeIn>
              </div>
            ))}
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}
