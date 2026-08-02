import Link from "next/link"
import { FadeIn } from "@/components/motion/FadeIn"

export function Footer() {
  return (
    <footer className="border-t border-white/10 bg-background pt-24 pb-12 overflow-hidden">
      <div className="max-w-[1440px] mx-auto px-6 md:px-12 xl:px-24">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-24">
          
          <FadeIn delay={0.1} className="lg:col-span-2">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-8 h-8 bg-brand-electric rounded-sm flex items-center justify-center">
                <span className="text-white font-bold font-display leading-none text-xl">A</span>
              </div>
              <span className="font-display font-bold text-xl tracking-tight text-white">
                Antview
              </span>
            </div>
            <p className="text-muted-foreground max-w-sm mb-8">
              We engineer world-class artificial intelligence and enterprise software solutions for visionary companies.
            </p>
          </FadeIn>
          
          <FadeIn delay={0.2}>
            <h4 className="font-semibold text-white mb-6">Company</h4>
            <ul className="space-y-4">
              <li><Link href="/about" className="text-muted-foreground hover:text-white transition-colors">About</Link></li>
              <li><Link href="/services" className="text-muted-foreground hover:text-white transition-colors">Services</Link></li>
              <li><Link href="/case-studies" className="text-muted-foreground hover:text-white transition-colors">Case Studies</Link></li>
              <li><Link href="/blog" className="text-muted-foreground hover:text-white transition-colors">Journal</Link></li>
              <li><Link href="/contact" className="text-muted-foreground hover:text-white transition-colors">Contact</Link></li>
            </ul>
          </FadeIn>
          
          <FadeIn delay={0.3}>
            <h4 className="font-semibold text-white mb-6">Legal</h4>
            <ul className="space-y-4">
              <li><Link href="/privacy" className="text-muted-foreground hover:text-white transition-colors">Privacy Policy</Link></li>
              <li><Link href="/terms" className="text-muted-foreground hover:text-white transition-colors">Terms of Service</Link></li>
            </ul>
            
            <h4 className="font-semibold text-white mb-6 mt-12">Connect</h4>
            <ul className="space-y-4">
              <li><a href="#" className="text-muted-foreground hover:text-white transition-colors">Twitter (X)</a></li>
              <li><a href="#" className="text-muted-foreground hover:text-white transition-colors">LinkedIn</a></li>
              <li><a href="#" className="text-muted-foreground hover:text-white transition-colors">GitHub</a></li>
            </ul>
          </FadeIn>
        </div>
        
        <FadeIn delay={0.4} className="flex flex-col md:flex-row items-center justify-between pt-8 border-t border-white/10">
          <p className="text-muted-foreground text-sm">
            © {new Date().getFullYear()} Antview Technologies. All rights reserved.
          </p>
          <div className="flex items-center gap-6 mt-4 md:mt-0">
            <span className="text-sm text-muted-foreground">San Francisco, CA</span>
            <div className="w-1.5 h-1.5 rounded-full bg-brand-electric animate-pulse"></div>
            <span className="text-sm text-brand-electric">All systems operational</span>
          </div>
        </FadeIn>
      </div>
    </footer>
  )
}
