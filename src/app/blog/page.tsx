import { Navbar } from "@/components/layout/Navbar"
import { Footer } from "@/components/layout/Footer"
import { FadeIn } from "@/components/motion/FadeIn"
import { Reveal } from "@/components/motion/Reveal"
import { Button } from "@/components/ui/Button"
import { ArrowRight } from "lucide-react"

export default function Blog() {
  const posts = [
    { title: "The Architecture of High-Frequency Microservices", category: "Engineering", time: "8 min read", date: "Aug 02, 2026" },
    { title: "Design Systems in the Era of AI-Generated UI", category: "Design", time: "5 min read", date: "Jul 15, 2026" },
    { title: "Migrating from Kubernetes to Serverless GPUs", category: "Infrastructure", time: "12 min read", date: "Jun 28, 2026" },
    { title: "Type-Safe APIs with Zod and tRPC", category: "Engineering", time: "6 min read", date: "Jun 10, 2026" },
  ]

  return (
    <>
      <Navbar />
      <main className="flex min-h-screen flex-col overflow-hidden pt-32">
        <section className="py-24 border-b border-white/5 bg-white/[0.01]">
          <div className="max-w-[1440px] mx-auto px-6 md:px-12 xl:px-24">
            <Reveal>
              <h1 className="text-5xl md:text-8xl font-display font-bold tracking-tighter mb-8">
                The <span className="text-gradient">Journal.</span>
              </h1>
            </Reveal>
            <FadeIn delay={0.2}>
              <p className="text-xl md:text-2xl text-muted-foreground max-w-3xl">
                Insights, architectural breakdowns, and engineering philosophies from the Antview collective.
              </p>
            </FadeIn>
          </div>
        </section>

        <section className="py-32">
          <div className="max-w-[1440px] mx-auto px-6 md:px-12 xl:px-24">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
              {posts.map((post, i) => (
                <FadeIn key={i} delay={0.1 * i}>
                  <div className="group cursor-pointer">
                    <div className="aspect-[16/9] w-full bg-white/5 rounded-xl mb-6 overflow-hidden relative">
                      <div className="absolute inset-0 bg-brand-electric/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                      <div className="absolute bottom-4 left-4 flex gap-2">
                        <span className="px-3 py-1 bg-black/50 backdrop-blur text-xs font-bold uppercase tracking-widest text-white rounded-full">
                          {post.category}
                        </span>
                      </div>
                    </div>
                    <div className="flex items-center gap-4 text-sm text-muted-foreground mb-4">
                      <span>{post.date}</span>
                      <span className="w-1 h-1 rounded-full bg-white/20"></span>
                      <span>{post.time}</span>
                    </div>
                    <h2 className="text-2xl md:text-3xl font-display font-bold text-white mb-4 group-hover:text-brand-electric transition-colors">
                      {post.title}
                    </h2>
                    <Button variant="ghost" className="px-0 hover:bg-transparent text-brand-electric group-hover:translate-x-2 transition-transform">
                      Read Article <ArrowRight className="w-4 h-4 ml-2" />
                    </Button>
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
