import { Navbar } from "@/components/layout/Navbar"
import { Footer } from "@/components/layout/Footer"
import { FadeIn } from "@/components/motion/FadeIn"
import Link from "next/link"
import { Button } from "@/components/ui/Button"

export default function NotFound() {
  return (
    <>
      <Navbar />
      <main className="flex min-h-screen flex-col items-center justify-center overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-brand-electric/10 via-background to-background z-0"></div>
        <FadeIn className="text-center relative z-10">
          <h1 className="text-[150px] md:text-[200px] font-display font-bold tracking-tighter leading-none text-transparent bg-clip-text bg-gradient-to-b from-white to-white/10">
            404
          </h1>
          <h2 className="text-2xl md:text-4xl font-bold text-white mb-6">Page Not Found</h2>
          <p className="text-muted-foreground max-w-md mx-auto mb-12">
            The route you are looking for has been deprecated or does not exist in the current architecture.
          </p>
          <Link href="/">
            <Button variant="magnetic" size="lg">Return to Base</Button>
          </Link>
        </FadeIn>
      </main>
      <Footer />
    </>
  )
}
