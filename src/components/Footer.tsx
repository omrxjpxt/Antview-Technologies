

export function Footer() {
  return (
    <footer className="bg-surface dark:bg-surface border-t border-outline-variant/10 py-section-gap">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-gutter px-margin-desktop max-w-[1440px] mx-auto">
        <div className="col-span-1 md:col-span-1">
          <div className="flex items-center gap-4 mb-8">
            <img 
              alt="Antview Logo" 
              className="w-8 h-8 object-contain" 
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuATIcBXms8Yuc8jPW-85M9QH9ezbDAOS_5wpILc5ORYkE8C9S61WpzdJr5tmBGUjAHpcVOai_DCJsktS4eHkb4s9E1JCtvP47kTxEpPmZ1kWog3rl22Ljlv2g-Hdc747BMBroOqazRUDIoa8P0_WI9b11zzQus6hUh9jV1f58jFFEcPekUDcPsADsgjplSrqB7o_k6SYZo6dzJYfdRRIfUdw1uhsot731aDVnOM46YHKxrFPjWwUi9d"
            />
            <span className="font-display-lg text-[24px] font-bold text-on-surface tracking-tighter">Antview</span>
          </div>
          <p className="font-body-md text-on-surface-variant/60 max-w-[200px]">Next-generation engineering for visionary companies.</p>
        </div>
        
        <div className="space-y-4">
          <h5 className="font-subheader text-label-sm uppercase tracking-widest text-on-surface mb-6">Contact</h5>
          <a className="block font-body-md text-on-surface-variant hover:text-on-surface transition-colors" href="mailto:hello@antview.tech">hello@antview.tech</a>
          <span className="block font-body-md text-on-surface-variant">+1 (555) 012-3456</span>
        </div>
        
        <div className="space-y-4">
          <h5 className="font-subheader text-label-sm uppercase tracking-widest text-on-surface mb-6">Social</h5>
          <div className="flex flex-col gap-4">
            <a className="font-body-md text-on-surface-variant hover:text-on-surface transition-colors focus:underline decoration-primary underline-offset-4" href="#">LinkedIn</a>
            <a className="font-body-md text-on-surface-variant hover:text-on-surface transition-colors focus:underline decoration-primary underline-offset-4" href="#">Twitter</a>
          </div>
        </div>
        
        <div className="space-y-4">
          <h5 className="font-subheader text-label-sm uppercase tracking-widest text-on-surface mb-6">Legal</h5>
          <div className="flex flex-col gap-4">
            <a className="font-body-md text-on-surface-variant hover:text-on-surface transition-colors focus:underline decoration-primary underline-offset-4" href="#">Privacy Policy</a>
            <a className="font-body-md text-on-surface-variant hover:text-on-surface transition-colors focus:underline decoration-primary underline-offset-4" href="#">Terms of Service</a>
          </div>
        </div>
      </div>
      
      <div className="max-w-[1440px] mx-auto px-margin-desktop mt-24 pt-12 border-t border-outline-variant/10 text-center md:text-left">
        <span className="font-body-md text-body-md text-on-surface-variant/40">© 2024 Antview Technologies. Engineering Excellence.</span>
      </div>
    </footer>
  );
}
