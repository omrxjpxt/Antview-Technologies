import { Navbar } from "@/components/layout/Navbar"
import { Footer } from "@/components/layout/Footer"
import { FadeIn } from "@/components/motion/FadeIn"
import { Reveal } from "@/components/motion/Reveal"
import { Card } from "@/components/ui/Card"
import { ArrowRight, Cpu, Cloud, Code, Smartphone, Zap, Shield } from "lucide-react"

export default function Services() {
  const services = [
    { icon: Cpu, title: "Artificial Intelligence", desc: "LLMs, RAG architectures, and custom neural networks built for scale." },
    { icon: Cloud, title: "Cloud Engineering", desc: "AWS/GCP architectures, Kubernetes orchestration, and serverless compute." },
    { icon: Code, title: "Custom Software", desc: "High-performance enterprise SaaS platforms and distributed systems." },
    { icon: Smartphone, title: "Mobile & Web", desc: "Native-feeling progressive web apps and cross-platform mobile solutions." },
    { icon: Zap, title: "Automation", desc: "Robotic process automation and agentic CI/CD pipelines." },
    { icon: Shield, title: "Security & DevOps", desc: "Zero-trust architectures, penetration testing, and DevSecOps pipelines." },
  ]

  return (
    <>
      <Navbar />
      <main className="flex min-h-screen flex-col overflow-hidden pt-32">
        <section className="py-24 border-b border-white/5 bg-white/[0.01]">
          <div className="max-w-[1440px] mx-auto px-6 md:px-12 xl:px-24">
            <Reveal>
              <h1 className="text-5xl md:text-8xl font-display font-bold tracking-tighter mb-8">
                Elite <span className="text-gradient">Capabilities.</span>
              </h1>
            </Reveal>
            <FadeIn delay={0.2}>
              <p className="text-xl md:text-2xl text-muted-foreground max-w-3xl">
                We deliver end-to-end software engineering solutions tailored for companies that refuse to compromise on performance or design.
              </p>
            </FadeIn>
          </div>
        </section>

        <section className="py-32">
          <div className="max-w-[1440px] mx-auto px-6 md:px-12 xl:px-24">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {services.map((service, i) => (
                <FadeIn key={i} delay={0.1 * i}>
                  <Card className="h-full bg-white/[0.02] border-white/5 hover:bg-white/[0.05] p-8 flex flex-col group cursor-pointer relative overflow-hidden">
                    <div className="absolute top-0 right-0 w-32 h-32 bg-brand-electric/10 rounded-full blur-[50px] -translate-y-1/2 translate-x-1/2 group-hover:bg-brand-electric/20 transition-colors duration-700"></div>
                    <div className="w-12 h-12 rounded-lg bg-white/5 flex items-center justify-center mb-8">
                      <service.icon className="w-6 h-6 text-white" />
                    </div>
                    <h3 className="text-2xl font-display font-bold text-white mb-4">{service.title}</h3>
                    <p className="text-muted-foreground flex-grow mb-8">{service.desc}</p>
                    <div className="flex items-center text-sm font-bold tracking-widest text-brand-electric uppercase">
                      Explore <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
                    </div>
                  </Card>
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
