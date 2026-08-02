export function CaseStudies() {
  return (
    <section className="py-section-gap">
      <div className="max-w-[1440px] mx-auto px-margin-desktop">
        <div className="flex justify-between items-end mb-24 border-b border-outline-variant/10 pb-12">
          <h2 className="font-display-lg text-display-lg tracking-tighter">Selected Works</h2>
          <a className="font-subheader text-subheader uppercase tracking-widest text-on-surface-variant hover:text-brand-electric transition-colors" href="#">All Projects [12]</a>
        </div>
        
        <div className="grid grid-cols-12 gap-y-32 gap-x-gutter">
          {/* Project 1 */}
          <div className="col-span-12 lg:col-span-7">
            <div className="relative overflow-hidden aspect-video bg-surface-container mb-8 group">
              <div className="absolute inset-0 bg-cover bg-center group-hover:scale-105 transition-transform duration-1000" style={{ backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuDDqxaPgPyLM3iyPLn4eMF0uFhgzLP8I36L-9nJoXASRMJorg1Hi693BX2U9rAD-dYOIYzNh7rVhC6qDLHUA1ndKkrJY5iu7bBQjoAYYnPEXhKq7eBamL8A04UGmP-HUfNI29KAoPqcKGCt-cyaqB490SEiwUnFvFyb9JkgpR6IkQKuur1a8H7TPDGuyVqolc7eqnRyMqsHgUST6tDLjRg6kjg7zsGioVRJoZHXJ8Kd6_PJDNWxxJJE')" }}></div>
            </div>
            <div className="flex justify-between items-start">
              <div>
                <span className="font-subheader text-label-sm uppercase tracking-widest text-on-surface-variant/50">01 / Fintech Ecosystem</span>
                <h3 className="font-display-lg text-headline-md mt-2">Project Cypher</h3>
              </div>
              <span className="material-symbols-outlined text-[32px]">north_east</span>
            </div>
          </div>
          
          {/* Project 2 */}
          <div className="col-span-12 lg:col-span-4 lg:col-start-9 lg:mt-32">
            <div className="relative overflow-hidden aspect-[4/5] bg-surface-container mb-8 group">
              <div className="absolute inset-0 bg-cover bg-center group-hover:scale-105 transition-transform duration-1000" style={{ backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuCF502wqTQsCAfiR8KUcL66Eufgx351H_5ELFpAzJrI_qU33s71CfB0lzo-hSoOQG4ygxQOA9GTXly2gcSlO0VI_yVne7Mpx9g8vrURl2wI822e3VNBKGkz_0IdOVtqWtUxqlIcjILRqDraWCfrbDn7bXSDu8LWgDUyCyAHjHRc9cDQrJQJI4dOsNk5BImtt1OlUCAAbdPbAZL4UOVMTtl2LSvKzWi3sv-1D_IGlKb2gC5R5_ZX99el')" }}></div>
            </div>
            <div>
              <span className="font-subheader text-label-sm uppercase tracking-widest text-on-surface-variant/50">02 / AI Compute</span>
              <h3 className="font-display-lg text-headline-md mt-2">The Aura Engine</h3>
            </div>
          </div>
          
          {/* Project 3 */}
          <div className="col-span-12 lg:col-span-8 lg:col-start-3">
            <div className="relative overflow-hidden aspect-[21/9] bg-surface-container mb-8 group">
              <div className="absolute inset-0 bg-cover bg-center group-hover:scale-105 transition-transform duration-1000" style={{ backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuB-9KYWLQ_87MGv40UGBd02WykinmITnT029P70l1kLvAzLU7hWhVlsRw_etHkn_u80rwjJ68pUnhxc1pemf4zIgTai7dlHDp6JlVrutEKwfEQBwR3r54kj_BsjiC47uxsQFw7BGF4dw4nXPi_1yNLbfeOi5aYWNuK5j39NoGvWqdpvdVKM1UJB74vSydw5VQZpCzWn5vAkXrMaKrCxQdY2mzfvxM9oXloQbVeRKUyblcT2et4YXYeT')" }}></div>
            </div>
            <div className="flex justify-between items-start">
              <div>
                <span className="font-subheader text-label-sm uppercase tracking-widest text-on-surface-variant/50">03 / Platform Architecture</span>
                <h3 className="font-display-lg text-headline-md mt-2">Lumina OS</h3>
              </div>
              <span className="material-symbols-outlined text-[32px]">north_east</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
