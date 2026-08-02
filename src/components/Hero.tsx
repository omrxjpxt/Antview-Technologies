import { ShaderHero } from './ShaderHero';


export function Hero() {
  return (
    <section className="relative min-h-screen flex items-center pt-24">
      <div className="absolute inset-0 w-full h-full -z-10" style={{ display: 'block' }}>
        <ShaderHero />
      </div>
      <div className="absolute inset-0 hero-gradient -z-10"></div>
      
      <div className="max-w-[1440px] mx-auto px-margin-desktop w-full grid grid-cols-12 gap-gutter">
        <div className="col-span-12 lg:col-span-10 xl:col-span-8 space-y-12">
          <img 
            alt="Antview Logo Large" 
            className="w-20 h-20 md:w-24 md:h-24 opacity-80 mb-8" 
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuATIcBXms8Yuc8jPW-85M9QH9ezbDAOS_5wpILc5ORYkE8C9S61WpzdJr5tmBGUjAHpcVOai_DCJsktS4eHkb4s9E1JCtvP47kTxEpPmZ1kWog3rl22Ljlv2g-Hdc747BMBroOqazRUDIoa8P0_WI9b11zzQus6hUh9jV1f58jFFEcPekUDcPsADsgjplSrqB7o_k6SYZo6dzJYfdRRIfUdw1uhsot731aDVnOM46YHKxrFPjWwUi9d"
          />
          <h1 className="font-display-2xl text-display-2xl tracking-tighter leading-[1.05] max-w-4xl">
            Building the <span className="text-brand-electric">Intelligence</span> of Tomorrow.
          </h1>
          <p className="font-body-lg text-body-lg text-on-surface-variant/80 max-w-xl">
            World-class software engineering for the next era of innovation. We architect systems that redefine scalability and performance.
          </p>
          <div className="flex flex-wrap gap-6 pt-4">
            <button className="bg-brand-electric text-white px-10 py-5 font-subheader text-subheader uppercase tracking-widest hover:shadow-[0_0_30px_rgba(0,102,255,0.4)] transition-all">
              Start Project
            </button>
            <button className="border border-outline-variant/40 text-on-surface px-10 py-5 font-subheader text-subheader uppercase tracking-widest hover:bg-white/5 transition-all">
              View Work
            </button>
          </div>
        </div>
        
        <div className="col-span-12 mt-20 flex flex-wrap gap-12 md:gap-24 border-t border-outline-variant/10 pt-12">
          <div>
            <div className="font-display-lg text-[40px] font-bold text-on-surface">50+</div>
            <div className="font-subheader text-label-sm uppercase tracking-[0.2em] text-on-surface-variant">Global Awards</div>
          </div>
          <div>
            <div className="font-display-lg text-[40px] font-bold text-on-surface">12M+</div>
            <div className="font-subheader text-label-sm uppercase tracking-[0.2em] text-on-surface-variant">Active Users</div>
          </div>
          <div>
            <div className="font-display-lg text-[40px] font-bold text-on-surface">99.9%</div>
            <div className="font-subheader text-label-sm uppercase tracking-[0.2em] text-on-surface-variant">Engineering Uptime</div>
          </div>
        </div>
      </div>
    </section>
  );
}
