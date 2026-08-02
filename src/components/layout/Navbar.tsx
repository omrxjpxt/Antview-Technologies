'use client';

import * as React from "react"
import Link from "next/link"
import { motion, useScroll, useMotionValueEvent } from "framer-motion"
import { Button } from "@/components/ui/Button"
import { cn } from "@/lib/utils"

export function Navbar() {
  const { scrollY } = useScroll()
  const [hidden, setHidden] = React.useState(false)
  const [isScrolled, setIsScrolled] = React.useState(false)

  useMotionValueEvent(scrollY, "change", (latest) => {
    const previous = scrollY.getPrevious() ?? 0
    if (latest > previous && latest > 150) {
      setHidden(true)
    } else {
      setHidden(false)
    }
    setIsScrolled(latest > 50)
  })

  return (
    <motion.nav
      variants={{
        visible: { y: 0 },
        hidden: { y: "-100%" },
      }}
      animate={hidden ? "hidden" : "visible"}
      transition={{ duration: 0.35, ease: "easeInOut" }}
      className={cn(
        "fixed top-0 w-full z-50 transition-all duration-500",
        isScrolled ? "bg-background/70 backdrop-blur-xl border-b border-white/5 py-4" : "bg-transparent py-6"
      )}
    >
      <div className="max-w-[1440px] mx-auto px-6 md:px-12 xl:px-24 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-3 group">
          <div className="w-8 h-8 bg-brand-electric rounded-sm group-hover:scale-90 transition-transform flex items-center justify-center">
            <span className="text-white font-bold font-display leading-none text-xl">A</span>
          </div>
          <span className="font-display font-bold text-xl tracking-tight text-white group-hover:text-white/80 transition-colors">
            Antview
          </span>
        </Link>
        
        <div className="hidden md:flex items-center gap-8">
          <Link href="/services" className="text-sm font-medium text-white/70 hover:text-white transition-colors">Services</Link>
          <Link href="/case-studies" className="text-sm font-medium text-white/70 hover:text-white transition-colors">Work</Link>
          <Link href="/process" className="text-sm font-medium text-white/70 hover:text-white transition-colors">Process</Link>
          <Link href="/about" className="text-sm font-medium text-white/70 hover:text-white transition-colors">About</Link>
        </div>
        
        <div className="flex items-center gap-4">
          <Button variant="ghost" className="hidden lg:inline-flex">Sign In</Button>
          <Link href="/contact">
            <Button variant="magnetic">Start Project</Button>
          </Link>
        </div>
      </div>
    </motion.nav>
  )
}
