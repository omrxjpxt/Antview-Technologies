import { Navbar } from "@/components/layout/Navbar"
import { Footer } from "@/components/layout/Footer"
import { FadeIn } from "@/components/motion/FadeIn"
import { Reveal } from "@/components/motion/Reveal"
import { Parallax } from "@/components/motion/Parallax"
import { Button } from "@/components/ui/Button"
import { Card, CardContent } from "@/components/ui/Card"
import { ArrowRight, Code2, Cpu, Globe, Layers, Zap } from "lucide-react"

export default function Home() {
  return (
    <>
      <Navbar />
      <main className="flex min-h-screen flex-col overflow-hidden">
        
        {/* Immersive Hero */}
        <section className="relative min-h-screen flex items-center justify-center pt-24 pb-12 overflow-hidden">
          {/* Abstract ambient background */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-brand-electric/10 rounded-full blur-[120px] opacity-70 mix-blend-screen pointer-events-none"></div>
          
          <div className="max-w-[1440px] mx-auto px-6 md:px-12 xl:px-24 relative z-10 flex flex-col items-center text-center">
            <FadeIn delay={0.1}>
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-white/10 bg-white/5 backdrop-blur-md mb-8">
                <span className="w-2 h-2 rounded-full bg-brand-electric animate-pulse"></span>
                <span className="text-xs font-medium tracking-wide uppercase text-white/80">Antview Engine v4.0 Active</span>
              </div>
            </FadeIn>
            
            <Reveal delay={0.2}>
              <h1 className="text-5xl md:text-7xl lg:text-[100px] font-display font-bold tracking-tighter leading-[0.9] mb-8">
                Engineering <br />
                <span className="text-gradient">the Future.</span>
              </h1>
            </Reveal>
            
            <FadeIn delay={0.4}>
              <p className="text-lg md:text-2xl text-muted-foreground max-w-3xl mx-auto mb-12 font-light tracking-tight">
                We are an elite software engineering collective building world-class artificial intelligence, distributed systems, and ultra-premium digital products.
              </p>
            </FadeIn>
            
            <FadeIn delay={0.5} className="flex flex-col sm:flex-row items-center gap-6">
              <Button variant="magnetic" size="lg" className="w-full sm:w-auto text-lg h-14 px-8">
                Initialize Project
              </Button>
              <Button variant="ghost" size="lg" className="w-full sm:w-auto text-lg h-14 px-8 gap-2 group">
                Explore Architecture 
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </Button>
            </FadeIn>
          </div>
        </section>

        {/* Company Overview (Metrics) */}
        <section className="py-24 border-y border-white/5 bg-white/[0.01]">
          <div className="max-w-[1440px] mx-auto px-6 md:px-12 xl:px-24">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-12 md:gap-6 divide-x divide-white/5">
              {[
                { label: "Uptime SLA", value: "99.99%" },
                { label: "Latency", value: "<10ms" },
                { label: "Global Deployments", value: "150+" },
                { label: "Engineering Awards", value: "12" }
              ].map((stat, i) => (
                <FadeIn key={i} delay={0.1 * i} className="text-center px-4">
                  <div className="text-4xl md:text-5xl font-display font-bold text-white mb-2">{stat.value}</div>
                  <div className="text-sm font-medium tracking-widest uppercase text-muted-foreground">{stat.label}</div>
                </FadeIn>
              ))}
            </div>
          </div>
        </section>

        {/* Services Preview (Architectural Grid) */}
        <section className="py-32 relative">
          <div className="max-w-[1440px] mx-auto px-6 md:px-12 xl:px-24">
            <div className="flex flex-col md:flex-row justify-between items-end mb-20 gap-8">
              <div className="max-w-2xl">
                <Reveal>
                  <h2 className="text-4xl md:text-6xl font-display font-bold tracking-tight mb-6">Core Capabilities</h2>
                </Reveal>
                <FadeIn delay={0.2}>
                  <p className="text-xl text-muted-foreground">Precision-engineered solutions designed for extreme scale, security, and performance.</p>
                </FadeIn>
              </div>
              <FadeIn delay={0.3}>
                <Button variant="outline">View All Services</Button>
              </FadeIn>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {[
                { icon: Cpu, title: "Artificial Intelligence", desc: "Proprietary LLMs, neural networks, and agentic workflows built for enterprise constraints." },
                { icon: Layers, title: "Distributed Systems", desc: "High-concurrency microservices architectures handling massive global traffic." },
                { icon: Globe, title: "Immersive Web", desc: "WebGL-powered frontends achieving Awwwards-level aesthetics without compromising Lighthouse scores." }
              ].map((service, i) => (
                <FadeIn key={i} delay={0.2 * i}>
                  <Card className="h-full bg-white/[0.02] border-white/5 hover:bg-white/[0.04] p-8 flex flex-col group">
                    <div className="w-12 h-12 rounded-lg bg-brand-electric/10 flex items-center justify-center mb-8 group-hover:scale-110 transition-transform duration-500">
                      <service.icon className="w-6 h-6 text-brand-electric" />
                    </div>
                    <h3 className="text-2xl font-display font-bold text-white mb-4">{service.title}</h3>
                    <p className="text-muted-foreground flex-grow">{service.desc}</p>
                  </Card>
                </FadeIn>
              ))}
            </div>
          </div>
        </section>

        {/* Featured Case Studies (Diagonal/Layered) */}
        <section className="py-32 bg-white/[0.01]">
          <div className="max-w-[1440px] mx-auto px-6 md:px-12 xl:px-24">
            <Reveal>
              <h2 className="text-4xl md:text-6xl font-display font-bold tracking-tight mb-20 text-center">Selected Showcases</h2>
            </Reveal>

            <div className="space-y-32">
              {[
                { title: "Project Nexus", category: "Fintech Core", color: "from-blue-500/20" },
                { title: "Aura Engine", category: "AI Compute", color: "from-purple-500/20" }
              ].map((project, i) => (
                <div key={i} className={`flex flex-col ${i % 2 !== 0 ? 'md:flex-row-reverse' : 'md:flex-row'} items-center gap-12 md:gap-24`}>
                  <FadeIn delay={0.2} direction={i % 2 !== 0 ? 'right' : 'left'} className="w-full md:w-1/2">
                    <div className="relative aspect-[4/3] rounded-2xl overflow-hidden border border-white/10 group">
                      <div className={`absolute inset-0 bg-gradient-to-tr ${project.color} to-transparent opacity-50 mix-blend-overlay z-10`}></div>
                      <div className="absolute inset-0 bg-zinc-900 group-hover:scale-105 transition-transform duration-1000"></div>
                      {/* Fake UI mockup overlay */}
                      <div className="absolute inset-8 border border-white/10 rounded-lg bg-black/50 backdrop-blur flex flex-col overflow-hidden z-20">
                        <div className="h-8 border-b border-white/10 flex items-center px-4 gap-2">
                          <div className="w-2 h-2 rounded-full bg-red-500/50"></div>
                          <div className="w-2 h-2 rounded-full bg-yellow-500/50"></div>
                          <div className="w-2 h-2 rounded-full bg-green-500/50"></div>
                        </div>
                        <div className="flex-1 p-4 flex flex-col gap-4">
                          <div className="w-1/3 h-4 bg-white/5 rounded"></div>
                          <div className="w-full h-32 bg-white/5 rounded"></div>
                        </div>
                      </div>
                    </div>
                  </FadeIn>
                  <FadeIn delay={0.4} direction="up" className="w-full md:w-1/2">
                    <div className="text-xs font-bold tracking-widest uppercase text-brand-electric mb-4">{project.category}</div>
                    <h3 className="text-4xl md:text-5xl font-display font-bold text-white mb-6">{project.title}</h3>
                    <p className="text-lg text-muted-foreground mb-8">Architecting a unified computational layer processing billions of real-time events with sub-millisecond latency.</p>
                    <Button variant="outline" className="group">
                      Read Case Study <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
                    </Button>
                  </FadeIn>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Process Preview */}
        <section className="py-32 relative overflow-hidden">
          <Parallax offset={100} className="absolute -left-32 top-1/4 w-96 h-96 bg-brand-electric/5 rounded-full blur-[100px]"></Parallax>
          <div className="max-w-[1440px] mx-auto px-6 md:px-12 xl:px-24">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-24">
              <FadeIn>
                <h2 className="text-4xl md:text-6xl font-display font-bold tracking-tight mb-8">Methodology</h2>
                <p className="text-xl text-muted-foreground max-w-md">Our engineering process is rigorous, deterministic, and optimized for zero-defect delivery.</p>
              </FadeIn>
              
              <div className="space-y-12">
                {["Discovery & Architecture", "Rapid Prototyping", "Scalable Development", "Precision QA & Launch"].map((step, i) => (
                  <FadeIn key={i} delay={0.2 * i} className="flex gap-6 group">
                    <div className="text-2xl font-display font-bold text-white/20 group-hover:text-brand-electric transition-colors">0{i+1}</div>
                    <div>
                      <h4 className="text-xl font-bold text-white mb-2">{step}</h4>
                      <p className="text-muted-foreground">Rigorous validation and architectural blueprints before a single line of production code is written.</p>
                    </div>
                  </FadeIn>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Final CTA */}
        <section className="py-32 border-t border-white/5 relative overflow-hidden">
          <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-full max-w-4xl h-64 bg-brand-electric/20 blur-[150px] rounded-t-full"></div>
          <div className="max-w-[1440px] mx-auto px-6 md:px-12 xl:px-24 text-center relative z-10">
            <Reveal delay={0.1}>
              <h2 className="text-5xl md:text-8xl font-display font-bold tracking-tighter mb-8">Ready to Build?</h2>
            </Reveal>
            <FadeIn delay={0.3}>
              <p className="text-xl text-muted-foreground max-w-2xl mx-auto mb-12">
                Join the vanguard of digital innovation. Partner with Antview to architect your next breakthrough.
              </p>
              <Button variant="magnetic" size="lg" className="h-16 px-12 text-lg">
                Start the Conversation
              </Button>
            </FadeIn>
          </div>
        </section>

      </main>
      <Footer />
    </>
  )
}
