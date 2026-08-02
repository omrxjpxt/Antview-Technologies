export function Philosophy() {
  return (
    <section className="py-section-gap bg-surface-container-low/30">
      <div className="max-w-[1440px] mx-auto px-margin-desktop grid grid-cols-12 gap-gutter items-center">
        <div className="col-span-12 lg:col-span-5 mb-12 lg:mb-0">
          <span className="font-subheader text-label-sm uppercase tracking-[0.3em] text-brand-electric">Philosophy</span>
          <h2 className="font-display-lg text-display-lg mt-6 leading-tight">Built for the next decade, not just the next launch.</h2>
          <p className="font-body-lg text-on-surface-variant/70 mt-8 mb-12">We avoid technical debt by adhering to rigorous engineering standards and an uncompromising culture of quality.</p>
          
          <div className="space-y-8">
            <div className="flex gap-6">
              <div className="flex-shrink-0 w-12 h-12 bg-on-surface/5 flex items-center justify-center">
                <span className="material-symbols-outlined text-brand-electric">verified</span>
              </div>
              <div>
                <h4 className="font-headline-md text-[18px] mb-2 uppercase tracking-wide">99.99% Reliability</h4>
                <p className="text-on-surface-variant/60 font-body-md">Redundant systems architecture for zero downtime applications.</p>
              </div>
            </div>
            
            <div className="flex gap-6">
              <div className="flex-shrink-0 w-12 h-12 bg-on-surface/5 flex items-center justify-center">
                <span className="material-symbols-outlined text-brand-electric">speed</span>
              </div>
              <div>
                <h4 className="font-headline-md text-[18px] mb-2 uppercase tracking-wide">Performance Driven</h4>
                <p className="text-on-surface-variant/60 font-body-md">Low-latency data processing pipelines that scale with your growth.</p>
              </div>
            </div>
          </div>
        </div>
        
        <div className="col-span-12 lg:col-span-7 grid grid-cols-2 gap-8 pl-0 lg:pl-12">
          <div className="mt-24">
            <div className="chamfer-border aspect-[3/4] bg-surface-container p-12 group">
              <h3 className="font-display-lg text-[24px] mb-4">Engineering First</h3>
              <p className="text-on-surface-variant/60 mb-8">Our core focus is technical excellence. We build robust systems that handle millions of requests without breaking a sweat.</p>
              <div className="w-full h-48 bg-cover bg-center grayscale group-hover:grayscale-0 transition-all duration-500" style={{ backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuA9T06b_tsXjsNScMq5KKoK5vQNnVI1UqmPrrLCcG4ndjJ9izrEd0ZjQjSqDfRyWXE5vdnuYHoh06qRV6lLHOKG7Ea5OrdD96sve3WNNYqeaLlonZcp1FrNNVs6pnVMLTaGikCVh9_iePbTqw-W0TAy2Jn4YFwXxQpb1KmfvdMq2zxExX0kIZ03ccOskGLn2MwqzERcHk0eDFQ2D0qIp10sUzvZMwHBjs26ur1r7l3UxMscry1NZ0Zr')" }}></div>
            </div>
          </div>
          <div>
            <div className="chamfer-border aspect-[3/4] bg-surface-container p-12 group">
              <h3 className="font-display-lg text-[24px] mb-4">Future-Proof</h3>
              <p className="text-on-surface-variant/60 mb-8">Scalability is in our DNA. We architect solutions using modern stacks that adapt as technologies evolve over time.</p>
              <div className="w-full h-48 bg-cover bg-center grayscale group-hover:grayscale-0 transition-all duration-500" style={{ backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuA4fuGq8RwuOF0uV0yd4p0Dqby6PxmLgVt-9DduLdYvKrZg3gRRPxveODh0DBsR3eNi7HOqyRvyKiDmHymGppqE5PHbndos18XqF6VH1wZyz7_DnJQrkTNSTuUGlOgv_4AqOKNTIK_geGSpQ9AtzRnbBqIBzUDz8lNMWci_uUNBfFkZTxnsLZ7p26Ph58bhEUqyOuL6uaYGmCTlW_BIlLCpL_sAVPO3C0EuLc8om_kgCMUnc59rKl5Q')" }}></div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
