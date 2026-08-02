export function CTA() {
  return (
    <section className="py-section-gap relative overflow-hidden bg-primary-container">
      <div className="max-w-[1440px] mx-auto px-margin-desktop text-center relative z-10">
        <h2 className="font-display-2xl text-[80px] md:text-[120px] tracking-tighter leading-none mb-12">Ready to build?</h2>
        <p className="font-body-lg text-on-surface-variant/70 max-w-2xl mx-auto mb-16">Join the league of market leaders who leverage Antview to architect their future. Let's start the conversation today.</p>
        <button className="bg-brand-electric text-white px-16 py-8 font-display-lg text-[20px] uppercase tracking-widest hover:shadow-[0_0_50px_rgba(0,102,255,0.6)] transition-all transform hover:-translate-y-1">
          Start Project
        </button>
      </div>
      {/* Atmospheric glow */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[120%] h-[300px] bg-brand-electric/10 blur-[120px] rounded-full"></div>
    </section>
  );
}
