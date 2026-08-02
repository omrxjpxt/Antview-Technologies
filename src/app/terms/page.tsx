import { Navbar } from "@/components/layout/Navbar"
import { Footer } from "@/components/layout/Footer"
import { FadeIn } from "@/components/motion/FadeIn"

export default function Terms() {
  return (
    <>
      <Navbar />
      <main className="flex min-h-screen flex-col overflow-hidden pt-32">
        <section className="py-24">
          <div className="max-w-[800px] mx-auto px-6 md:px-12">
            <FadeIn>
              <h1 className="text-4xl md:text-6xl font-display font-bold tracking-tight mb-8">Terms of Service</h1>
              <p className="text-muted-foreground mb-12">Last updated: August 2, 2026</p>
              
              <div className="space-y-8 text-white/80 prose prose-invert prose-brand">
                <p>Welcome to Antview Technologies. By accessing our website and utilizing our services, you agree to be bound by the following terms and conditions.</p>
                
                <h3 className="text-2xl font-bold text-white mt-12 mb-4">1. Engineering Services</h3>
                <p>Antview Technologies provides elite software engineering, architecture, and design services. All deliverables are subject to the specific Master Services Agreement (MSA) signed between Antview and the Client.</p>
                
                <h3 className="text-2xl font-bold text-white mt-12 mb-4">2. Intellectual Property</h3>
                <p>Unless explicitly stated in the MSA, all proprietary methodologies, base code, and architectural blueprints remain the intellectual property of Antview Technologies.</p>
                
                <h3 className="text-2xl font-bold text-white mt-12 mb-4">3. Confidentiality</h3>
                <p>We maintain strict confidentiality regarding all client projects. Our engineers operate under NDAs to ensure your intellectual property remains secure.</p>
              </div>
            </FadeIn>
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}
