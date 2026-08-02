'use client';

import { Navbar } from "@/components/layout/Navbar"
import { Footer } from "@/components/layout/Footer"
import { FadeIn } from "@/components/motion/FadeIn"
import { Reveal } from "@/components/motion/Reveal"
import { Input } from "@/components/ui/Input"
import { Button } from "@/components/ui/Button"

export default function Contact() {
  return (
    <>
      <Navbar />
      <main className="flex min-h-screen flex-col overflow-hidden pt-32">
        <section className="py-24 border-b border-white/5 bg-white/[0.01]">
          <div className="max-w-[1440px] mx-auto px-6 md:px-12 xl:px-24">
            <Reveal>
              <h1 className="text-5xl md:text-8xl font-display font-bold tracking-tighter mb-8">
                Initiate <span className="text-gradient">Sequence.</span>
              </h1>
            </Reveal>
            <FadeIn delay={0.2}>
              <p className="text-xl md:text-2xl text-muted-foreground max-w-3xl">
                Partner with our engineering collective to architect your next digital breakthrough.
              </p>
            </FadeIn>
          </div>
        </section>

        <section className="py-32">
          <div className="max-w-[1440px] mx-auto px-6 md:px-12 xl:px-24">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-24">
              <FadeIn delay={0.2}>
                <form className="space-y-8 bg-white/[0.02] p-8 md:p-12 rounded-2xl border border-white/5">
                  <h2 className="text-3xl font-display font-bold text-white mb-8">Project Details</h2>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <label className="text-sm font-medium text-white">First Name</label>
                      <Input placeholder="John" className="h-12 bg-white/5 border-white/10" />
                    </div>
                    <div className="space-y-2">
                      <label className="text-sm font-medium text-white">Last Name</label>
                      <Input placeholder="Doe" className="h-12 bg-white/5 border-white/10" />
                    </div>
                  </div>
                  
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-white">Work Email</label>
                    <Input type="email" placeholder="john@company.com" className="h-12 bg-white/5 border-white/10" />
                  </div>
                  
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-white">Project Scope</label>
                    <textarea 
                      className="flex min-h-[120px] w-full rounded-md border border-white/10 bg-white/5 px-3 py-2 text-sm placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-brand-electric"
                      placeholder="Tell us about the architecture you want to build..."
                    ></textarea>
                  </div>
                  
                  <Button variant="magnetic" className="w-full h-14 text-lg">Initialize Request</Button>
                </form>
              </FadeIn>

              <FadeIn delay={0.4} className="flex flex-col justify-between">
                <div>
                  <h2 className="text-3xl font-display font-bold text-white mb-6">Global Presence</h2>
                  <p className="text-lg text-muted-foreground mb-12">
                    Our collective operates globally, with primary engineering hubs in North America and Europe.
                  </p>
                  
                  <div className="space-y-8">
                    <div>
                      <h4 className="text-sm font-bold tracking-widest uppercase text-brand-electric mb-2">San Francisco (HQ)</h4>
                      <p className="text-white">100 Market Street<br />Suite 400<br />San Francisco, CA 94105</p>
                    </div>
                    <div>
                      <h4 className="text-sm font-bold tracking-widest uppercase text-brand-electric mb-2">London</h4>
                      <p className="text-white">1 Canada Square<br />Level 39<br />London E14 5AB</p>
                    </div>
                  </div>
                </div>
                
                <div className="mt-12 pt-12 border-t border-white/10">
                  <h4 className="text-sm font-bold tracking-widest uppercase text-brand-electric mb-2">Direct Inquiries</h4>
                  <p className="text-2xl font-display font-bold text-white">hello@antview.tech</p>
                </div>
              </FadeIn>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}
