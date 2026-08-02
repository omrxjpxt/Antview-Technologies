

export function Navbar() {
  return (
    <nav className="fixed top-0 w-full z-50 bg-surface/80 dark:bg-surface/80 backdrop-blur-xl border-b border-outline-variant/10">
      <div className="flex justify-between items-center w-full px-margin-desktop py-6 max-w-[1440px] mx-auto">
        <div className="flex items-center gap-4">
          <img 
            alt="Antview Logo" 
            className="w-10 h-10 object-contain" 
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuATIcBXms8Yuc8jPW-85M9QH9ezbDAOS_5wpILc5ORYkE8C9S61WpzdJr5tmBGUjAHpcVOai_DCJsktS4eHkb4s9E1JCtvP47kTxEpPmZ1kWog3rl22Ljlv2g-Hdc747BMBroOqazRUDIoa8P0_WI9b11zzQus6hUh9jV1f58jFFEcPekUDcPsADsgjplSrqB7o_k6SYZo6dzJYfdRRIfUdw1uhsot731aDVnOM46YHKxrFPjWwUi9d" 
          />
          <span className="font-display-lg text-[24px] font-bold text-on-surface dark:text-on-surface tracking-tighter">Antview</span>
        </div>
        <div className="hidden md:flex items-center gap-10">
          <a className="font-subheader text-subheader uppercase tracking-widest text-primary font-bold border-b-2 border-primary pb-1" href="#">Services</a>
          <a className="font-subheader text-subheader uppercase tracking-widest text-on-surface-variant/70 hover:text-on-surface transition-colors" href="#">Work</a>
          <a className="font-subheader text-subheader uppercase tracking-widest text-on-surface-variant/70 hover:text-on-surface transition-colors" href="#">Process</a>
          <a className="font-subheader text-subheader uppercase tracking-widest text-on-surface-variant/70 hover:text-on-surface transition-colors" href="#">Stack</a>
        </div>
        <button className="bg-on-surface text-surface px-8 py-3 font-subheader text-subheader uppercase tracking-widest hover:opacity-80 transition-all active:scale-95">
          Start Project
        </button>
      </div>
    </nav>
  );
}
