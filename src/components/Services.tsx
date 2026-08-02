export function Services() {
  return (
    <section className="py-section-gap">
      <div className="max-w-[1440px] mx-auto px-margin-desktop">
        <div className="mb-24 flex justify-between items-end">
          <div className="max-w-2xl">
            <span className="font-subheader text-label-sm uppercase tracking-[0.3em] text-brand-electric">Capabilities</span>
            <h2 className="font-display-lg text-display-lg mt-4">Precision-engineered digital solutions.</h2>
          </div>
        </div>
        
        <div className="grid grid-cols-12 gap-8">
          {/* AI Systems (Massive) */}
          <div className="col-span-12 lg:col-span-8 glass-panel p-12 relative overflow-hidden group">
            <div className="relative z-10">
              <span className="material-symbols-outlined text-brand-electric text-[48px] mb-8">psychology</span>
              <h3 className="font-display-lg text-headline-md mb-6">AI Systems</h3>
              <p className="font-body-lg text-on-surface-variant/70 max-w-md">Developing proprietary LLMs, agentic workflows, and predictive analytics engines at scale.</p>
              <div className="mt-12 flex gap-3 flex-wrap">
                <span className="bg-on-surface/5 px-4 py-2 font-label-sm uppercase tracking-tighter text-label-sm">Neural Networks</span>
                <span className="bg-on-surface/5 px-4 py-2 font-label-sm uppercase tracking-tighter text-label-sm">Computer Vision</span>
                <span className="bg-on-surface/5 px-4 py-2 font-label-sm uppercase tracking-tighter text-label-sm">NLP Pipeline</span>
              </div>
            </div>
            <div className="absolute top-0 right-0 w-64 h-64 bg-brand-electric/10 rounded-full blur-[100px] -translate-y-1/2 translate-x-1/2 group-hover:bg-brand-electric/20 transition-all duration-700"></div>
          </div>
          
          {/* Enterprise Software (Vertical) */}
          <div className="col-span-12 lg:col-span-4 glass-panel p-12 flex flex-col justify-between">
            <div>
              <span className="material-symbols-outlined text-brand-electric text-[48px] mb-8">deployed_code</span>
              <h3 className="font-display-lg text-headline-md mb-6">Enterprise Software</h3>
              <p className="font-body-md text-on-surface-variant/70">Secure, distributed systems built for high-concurrency and mission-critical performance.</p>
            </div>
            <div className="mt-12 pt-8 border-t border-outline-variant/10">
              <a className="group flex items-center gap-3 font-subheader text-label-sm uppercase tracking-widest text-brand-electric" href="#">
                View Architecture <span className="material-symbols-outlined group-hover:translate-x-2 transition-transform">arrow_forward</span>
              </a>
            </div>
          </div>
          
          {/* Design Engineering (Horizontal) */}
          <div className="col-span-12 glass-panel p-12 flex flex-col md:flex-row justify-between items-start md:items-center">
            <div className="max-w-xl">
              <span className="material-symbols-outlined text-brand-electric text-[48px] mb-8">architecture</span>
              <h3 className="font-display-lg text-headline-md mb-4">Design Engineering</h3>
              <p className="font-body-lg text-on-surface-variant/70">Bridging the gap between hyper-aesthetic design and complex front-end performance.</p>
            </div>
            <div className="mt-8 md:mt-0 flex flex-wrap gap-4">
              <div className="h-32 w-48 bg-surface-container border border-outline-variant/20 relative overflow-hidden group">
                <div className="absolute inset-0 bg-cover bg-center group-hover:scale-110 transition-transform duration-700" style={{ backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuCe-sGt5GiuvwYzv_jsnblbrfzQL9kigVCPFx-bCNDzYtoRoruEnzCCuQt9JVxPX2ItPFsE2m9AZ_8b_c9mqDS7lkNRe2jdjtJHgr0NG7blgdZ259DxLI9l7c0MOmaHZZlpWiPo6aseP7pXkZCjNGMRF_riVBKqcSIMvxZ77_RFqHgZsMaOXuiCPeU4zM-oYzWRm5LC5gG8DH1utqC2ne1qYB-eOsUHgo78qoyZwLBqgxkGKj6khDVu')" }}></div>
              </div>
              <div className="h-32 w-48 bg-surface-container border border-outline-variant/20 relative overflow-hidden group">
                <div className="absolute inset-0 bg-cover bg-center group-hover:scale-110 transition-transform duration-700" style={{ backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuA2e_e5e9YCsyWnFabi8rwFRobkJP6Z3BjWJkvk8BXUXpmpNQ810wQYfdxtPm-EOYpQ8adUXmwzhLFvadRo0oh9bMLWaQMgygzSeda9ysxDHpDiPBzTxwXX6ZBPXeOCWDGsgxHV6OV2nUgIliKoGdi7M9CgAsZxXr4n4NTowjRHmTc0sM-5MKbIqii7F9lfsCC2mR3mOejmBPKMmIwM1_WaLSRLEsVOFvb6cKp-pbximULz3_ipAr4h')" }}></div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
