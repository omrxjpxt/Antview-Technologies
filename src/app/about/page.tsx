import { Navbar } from "@/components/layout/Navbar"
import { Footer } from "@/components/layout/Footer"
import { FadeIn } from "@/components/motion/FadeIn"
import { Reveal } from "@/components/motion/Reveal"

export default function About() {
  return (
    <>
      <Navbar />
      <main className="flex min-h-screen flex-col overflow-hidden pt-32">
        {/* Header */}
        <section className="py-24 border-b border-white/5 bg-white/[0.01]">
          <div className="max-w-[1440px] mx-auto px-6 md:px-12 xl:px-24">
            <Reveal>
              <h1 className="text-5xl md:text-8xl font-display font-bold tracking-tighter mb-8">
                Building the <br /> <span className="text-gradient">Impossible.</span>
              </h1>
            </Reveal>
            <FadeIn delay={0.2}>
              <p className="text-xl md:text-2xl text-muted-foreground max-w-3xl">
                We are a collective of elite software engineers, designers, and architects united by a singular mission: to push the boundaries of digital innovation.
              </p>
            </FadeIn>
          </div>
        </section>

        {/* Mission & Vision */}
        <section className="py-32">
          <div className="max-w-[1440px] mx-auto px-6 md:px-12 xl:px-24">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-24">
              <FadeIn>
                <h3 className="text-sm font-bold tracking-widest uppercase text-brand-electric mb-4">Our Mission</h3>
                <h2 className="text-3xl md:text-4xl font-display font-bold text-white mb-6">Engineer at the Edge</h2>
                <p className="text-lg text-muted-foreground">
                  To provide visionary companies with the technical firepower needed to build world-class artificial intelligence and enterprise systems. We don't just write code; we engineer competitive advantages.
                </p>
              </FadeIn>
              <FadeIn delay={0.2}>
                <h3 className="text-sm font-bold tracking-widest uppercase text-brand-electric mb-4">Our Vision</h3>
                <h2 className="text-3xl md:text-4xl font-display font-bold text-white mb-6">The Future is Automated</h2>
                <p className="text-lg text-muted-foreground">
                  We believe in a future where software fundamentally accelerates human progress. Our vision is to be the premier architectural partner for companies defining that future.
                </p>
              </FadeIn>
            </div>
          </div>
        </section>

        {/* Values */}
        <section className="py-32 bg-white/[0.02]">
          <div className="max-w-[1440px] mx-auto px-6 md:px-12 xl:px-24">
            <Reveal>
              <h2 className="text-4xl md:text-6xl font-display font-bold tracking-tight mb-20">Core Principles</h2>
            </Reveal>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
              {[
                { title: "Uncompromising Quality", desc: "We believe in writing deterministic, typed, and extensively tested code. Quality is not a feature; it is the foundation." },
                { title: "Aesthetic Precision", desc: "We bridge the gap between heavy backend engineering and ultra-premium frontend interfaces." },
                { title: "Radical Transparency", desc: "No black boxes. We build in the open with our partners, sharing architectural decisions and progress." }
              ].map((value, i) => (
                <FadeIn key={i} delay={0.2 * i}>
                  <div className="border-t border-white/20 pt-6">
                    <h3 className="text-2xl font-bold text-white mb-4">{value.title}</h3>
                    <p className="text-muted-foreground">{value.desc}</p>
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
