import { Navbar } from "@/components/layout/Navbar"
import { Footer } from "@/components/layout/Footer"
import { FadeIn } from "@/components/motion/FadeIn"

export default function Privacy() {
  return (
    <>
      <Navbar />
      <main className="flex min-h-screen flex-col overflow-hidden pt-32">
        <section className="py-24">
          <div className="max-w-[800px] mx-auto px-6 md:px-12">
            <FadeIn>
              <h1 className="text-4xl md:text-6xl font-display font-bold tracking-tight mb-8">Privacy Policy</h1>
              <p className="text-muted-foreground mb-12">Last updated: August 2, 2026</p>
              
              <div className="space-y-8 text-white/80 prose prose-invert prose-brand">
                <p>At Antview Technologies, we treat data privacy with the same architectural rigor as our software systems.</p>
                
                <h3 className="text-2xl font-bold text-white mt-12 mb-4">1. Data Collection</h3>
                <p>We collect minimal telemetry data strictly for performance monitoring and diagnostic purposes. We do not sell data to third-party brokers.</p>
                
                <h3 className="text-2xl font-bold text-white mt-12 mb-4">2. Security</h3>
                <p>All data transmitted through our systems is encrypted at rest and in transit using enterprise-grade cryptographic standards.</p>
                
                <h3 className="text-2xl font-bold text-white mt-12 mb-4">3. Contact</h3>
                <p>For any privacy-related inquiries or data deletion requests, please contact our Data Protection Officer at privacy@antview.tech.</p>
              </div>
            </FadeIn>
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}
