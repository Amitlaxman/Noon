import Image from "next/image";
import Link from "next/link";

const services = [
  { id: 1, title: "Bespoke Invites", desc: "Handcrafted suites for weddings and galas." },
  { id: 2, title: "Brand Identity", desc: "Regal logos and stationary for elite agencies." },
  { id: 3, title: "Custom Packaging", desc: "Tactile experiences that linger in memory." },
];

export default function Home() {
  return (
    <main className="min-h-screen flex flex-col items-center relative overflow-x-hidden selection:bg-noon-gold selection:text-noon-black">
      
      {/* --- 1. WATERMARK (Fixed Background Texture) --- */}

      {/* --- NAVIGATION --- */}
      <nav className="w-full fixed top-0 z-50 flex justify-between items-center px-6 md:px-12 py-2 bg-noon-black/80 backdrop-blur-sm border-b border-white/5">


        {/* --- 2. SECONDARY LOGO (Navbar) --- */}
        <div className="w-32 md:w-40">
          <Image 
            src="/images/secondary-logo.png" 
            alt="Noon Agency" 
            width={160} 
            height={50} 
            className="object-contain"
          />
        </div>

        <div className="hidden md:flex gap-10 text-xs tracking-ultra uppercase text-noon-cream">
          <Link href="#work" className="hover:text-noon-gold transition-colors duration-300">Work</Link>
          <Link href="#about" className="hover:text-noon-gold transition-colors duration-300">Studio</Link>
          <Link href="#contact" className="hover:text-noon-gold transition-colors duration-300">Contact</Link>
        </div>
      </nav>

      {/* --- HERO SECTION --- */}
      <section className="h-screen w-full flex flex-col justify-center items-center relative z-10 px-4">
        <div className="text-center space-y-8 animate-fade-in flex flex-col items-center">
          
          <h2 className="text-noon-gold text-xs md:text-sm tracking-[0.5em] uppercase pl-2">
            Est. 2025
          </h2>

          {/* --- 3. PRIMARY LOGO (Hero Center) --- */}
          <div className="w-64 md:w-96">
             <Image 
              src="/images/primary-logo.png" 
              alt="Noon - By M&A" 
              width={500} 
              height={300} 
              priority
              className="object-contain drop-shadow-2xl"
            />
          </div>

          <p className="max-w-md mx-auto text-noon-cream/70 text-sm md:text-base font-light tracking-widest mt-4">
            Where paper meets prestige.
          </p>

          <div className="pt-8">
            <Link 
              href="#contact"
              className="px-8 py-3 border border-noon-gold text-noon-gold text-xs tracking-ultra uppercase hover:bg-noon-gold hover:text-noon-black transition-all duration-500"
            >
              Start Your Project
            </Link>
          </div>
        </div>
      </section>

      {/* --- ABOUT SECTION --- */}
      <section id="about" className="w-full py-24 px-6 relative z-10 bg-noon-black">
        {/* Decorative Vertical Line */}
        <div className="w-[1px] h-20 bg-gradient-to-b from-transparent via-noon-gold to-transparent mx-auto mb-12"></div>
        
        <div className="max-w-3xl mx-auto text-center relative">
          {/* --- 5. ICON (Decorative Separator) --- */}
          <div className="flex justify-center mb-6">
            <Image src="/images/icon.png" alt="icon" width={30} height={30} className="opacity-80" />
          </div>

          <p className="text-xl md:text-2xl leading-loose font-light text-noon-cream/90 font-sans">
            "Design is the silent ambassador of your brand." <br/>
            At <span className="text-noon-gold font-bold">Noon</span>, we craft artifacts 
            that capture the essence of celebration and the weight of legacy.
          </p>
        </div>
      </section>

      {/* --- PORTFOLIO GRID --- */}
      <section id="work" className="w-full py-20 px-6 md:px-12 bg-noon-charcoal relative z-10">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-end justify-between mb-16 border-b border-white/10 pb-4">
            <h3 className="text-noon-cream text-sm tracking-ultra uppercase">
              Selected Works
            </h3>
            <span className="text-noon-gold text-xs">01 / 03</span>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {services.map((service) => (
              <div 
                key={service.id} 
                className="group relative h-[500px] border border-white/5 hover:border-noon-gold transition-all duration-500 bg-noon-black flex flex-col justify-end p-8"
              >
                <div className="absolute top-6 right-6 text-noon-gold opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                  ↗
                </div>
                <h4 className="text-xl text-noon-cream mb-2 group-hover:text-noon-gold transition-colors duration-300">
                  {service.title}
                </h4>
                <p className="text-xs text-gray-500 tracking-widest uppercase group-hover:text-white transition-colors duration-300">
                  {service.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* --- FOOTER / CONTACT --- */}
      <section id="contact" className="w-full py-32 px-6 bg-noon-black relative z-10 overflow-hidden">
        <div className="max-w-5xl mx-auto flex flex-col md:flex-row items-center justify-between gap-12">
          
          <div className="text-left space-y-6">
            <h2 className="text-4xl md:text-6xl font-light text-noon-cream">
              Ready to create <br/> <span className="text-noon-gold italic">something timeless?</span>
            </h2>
            <a href="mailto:hello@noon.com" className="inline-block text-sm border-b border-noon-gold pb-1 text-noon-cream hover:text-noon-gold transition-colors">
              hello@noonbyma.com
            </a>
          </div>

          {/* --- 4. SUBMARK (Rotating Seal) --- */}
          <div className="relative w-32 h-32 md:w-48 md:h-48 flex-shrink-0">
             <Image 
              src="/images/submark.png" 
              alt="Noon Quality Seal" 
              fill
              className="object-contain animate-spin-slow opacity-80"
            />
          </div>

        </div>

        <footer className="mt-24 text-center text-white/20 text-[10px] tracking-[0.2em] uppercase">
          <p>© {new Date().getFullYear()} Noon - By M&A. All Rights Reserved.</p>
        </footer>
      </section>
    </main>
  );
}