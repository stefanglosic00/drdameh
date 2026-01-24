'use client'
import { useState, useEffect, useRef } from 'react'
import Image from 'next/image'

const Home = () => {
  const [activeTab, setActiveTab] = useState<'san' | 'corp' | 'fata'>('san')
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  
  // State for the interactive Signature section
  const [signatureActive, setSignatureActive] = useState<'left' | 'center' | 'right'>('center')

  // --- NEW: LOGIC FOR MOBILE GALLERY ---
  const [activeSlide, setActiveSlide] = useState(0);
  const scrollRef = useRef<HTMLDivElement>(null);

  const mobileImages = [
    { src: "/image5.jpg", alt: "Gallery 1" },
    { src: "/image6.jpg", alt: "Gallery 2" },
    { src: "/image8.jpg", alt: "Gallery 3" },
    { src: "/image9.jpg", alt: "Gallery 4" },
    { src: "/image10.jpg", alt: "Gallery 5" },
  ];

  const handleScroll = () => {
    if (scrollRef.current) {
      const index = Math.round(scrollRef.current.scrollLeft / scrollRef.current.clientWidth);
      setActiveSlide(index);
    }
  };

  // Animation setup
  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('animated')
        }
      })
    }, { threshold: 0.1 })

    document.querySelectorAll('.animate-on-scroll').forEach(el => {
      observer.observe(el)
    })

    // Immediate animations for top elements
    setTimeout(() => {
      document.querySelector('.promo-bar')?.classList.add('animated')
      document.querySelector('.header')?.classList.add('animated')
      document.querySelector('.hero')?.classList.add('animated')
    }, 100)

    return () => observer.disconnect()
  }, [])

  const services = {
    san: [
      { name: "Augmentare Mamară", desc: "Volum și formă ideală." },
      { name: "Mastopexie", desc: "Ridicare și fermitate." },
      { name: "Reducție", desc: "Confort și proporție." },
      { name: "Ginecomastie", desc: "Corecție masculină." },
    ],
    corp: [
      { name: "Liposucție HD", desc: "Sculptură corporală." },
      { name: "Abdominoplastie", desc: "Talie definită." },
      { name: "Lifting Brațe", desc: "Tonifiere." },
      { name: "Remodelare Fesieră", desc: "Volum natural." },
    ],
    fata: [
      { name: "Rinoplastie", desc: "Profil armonios." },
      { name: "Blefaroplastie", desc: "Privire tânără." },
      { name: "Lifting Facial", desc: "Rejuvenare totală." },
      { name: "Otoplastie", desc: "Corecție urechi." },
    ]
  }

  return (
    <div className="relative overflow-x-hidden bg-navy text-text-light selection:bg-gold selection:text-navy">
      
      {/* --- NAVIGATION --- */}
      <nav className={`header animate-on-scroll w-full transition-all duration-500 border-b bg-navy/95 backdrop-blur-md border-white/5 py-4`}>
        <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
          {/* Brand */}
          <div className="relative h-12 w-48">
             <Image 
               src="/logo.png" 
               alt="Dr. Dameh Logo" 
               fill 
               sizes="(max-width: 768px) 100vw, 200px"
               className="object-contain object-left"
               priority
             />
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center space-x-10 text-xs font-bold tracking-[0.15em] uppercase">
            <a href="#about" className="hover:text-gold transition-colors">Despre</a>
            <a href="#signature" className="hover:text-gold transition-colors">Proceduri</a>
            <a href="#gallery" className="hover:text-gold transition-colors">Galerie</a>
            <a href="#contact" className="hover:text-gold transition-colors">Contact</a>
          </div>

          {/* CTA */}
          <div className="hidden md:flex items-center">
             <a href="#contact" className="bg-gradient-gold hover:brightness-110 text-navy font-bold px-8 py-3 rounded-sm text-xs uppercase tracking-widest transition-all shadow-glow">
               Programează
             </a>
          </div>

          {/* Mobile Toggle */}
          <button className="md:hidden text-2xl text-gold" onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
            <i className={`fas ${mobileMenuOpen ? 'fa-times' : 'fa-bars'}`}></i>
          </button>
        </div>

        {/* Mobile Overlay */}
        {mobileMenuOpen && (
          <div className="absolute top-full left-0 w-full bg-navy border-b border-white/10 p-8 flex flex-col items-center gap-6 shadow-2xl animate-fade-in-up">
             <a href="#about" onClick={() => setMobileMenuOpen(false)} className="text-sm font-bold uppercase tracking-widest">Despre</a>
             <a href="#signature" onClick={() => setMobileMenuOpen(false)} className="text-sm font-bold uppercase tracking-widest">Proceduri</a>
             <a href="#gallery" onClick={() => setMobileMenuOpen(false)} className="text-sm font-bold uppercase tracking-widest">Galerie</a>
             <a href="#contact" onClick={() => setMobileMenuOpen(false)} className="text-gold font-bold uppercase tracking-widest">Contact</a>
          </div>
        )}
      </nav>

      {/* --- HERO SECTION --- */}
      <section className="relative min-h-screen flex items-center px-6 pt-20 overflow-hidden animate-on-scroll">
         {/* Abstract Glow Background */}
         <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-gold rounded-full blur-[200px] opacity-10 z-0 pointer-events-none"></div>
         
         <div className="max-w-7xl mx-auto w-full grid md:grid-cols-2 gap-16 items-center relative z-10">
           
           {/* Left: Text Content */}
           <div className="order-2 md:order-1 relative z-20">
              <div className="flex items-center gap-3 mb-8">
                 <span className="h-px w-12 bg-gold"></span>
                 <span className="text-gold text-xs font-bold uppercase tracking-[0.2em]">Exclusivitate & Rafinament</span>
              </div>
              
              <h1 className="font-serif text-5xl md:text-7xl leading-tight mb-6">
                Dr. Ghassan <br/>
                <span className="text-gold-gradient">Pascal Dameh</span>
              </h1>
              
              <p className="text-lg md:text-xl text-text-dim font-light tracking-wide leading-relaxed mb-10 max-w-lg">
                Arhitectura frumuseții tale, redefinită. <br/>
                Chirurgie plastică pentru cei care își doresc rezultate naturale, invizibile și perfecte.
              </p>

              <div className="flex flex-col sm:flex-row gap-5 mb-16">
                 <a href="#contact" className="bg-white text-navy px-8 py-4 font-bold text-xs uppercase tracking-widest hover:bg-gold transition-colors text-center shadow-lg">
                   Programează Consult
                 </a>
                 <a href="#signature" className="border border-white/20 text-white px-8 py-4 font-bold text-xs uppercase tracking-widest hover:border-gold hover:text-gold transition-colors text-center">
                   Vezi Rezultate
                 </a>
              </div>
           </div>

           {/* Right: Cinematic Portrait */}
           <div className="order-1 md:order-2 relative h-[350px] md:h-[550px] w-full">
              <div className="relative w-full h-full rounded-sm overflow-hidden border border-white/5 bg-navy-light shadow-2xl">
                 {/* Subtle overlay for text readability if needed */}
                 <div className="absolute inset-0 bg-gradient-to-t from-navy via-transparent to-transparent z-10 opacity-60"></div>
                 
                 {/* MAIN DOCTOR IMAGE */}
                 <Image 
                   src="/image1.jpg" 
                   alt="Dr. Ghassan Pascal Dameh" 
                   fill 
                   sizes="(max-width: 768px) 100vw, 50vw"
                   className="object-cover object-top hover:scale-105 transition-transform duration-1000"
                   priority
                 />
                 
                 {/* Floating Badge */}
                 <div className="absolute bottom-4 left-4 z-20 bg-navy/90 backdrop-blur border border-gold/30 p-6 shadow-glow hidden md:block">
                   <p className="font-serif text-xl text-gold italic">"Perfectiunea este doar un detaliu."</p>
                 </div>
              </div>
           </div>
         </div>
      </section>

      {/* --- SERVICES WITH IMAGES (Signature Interactive) --- */}
      <section id="signature" className="py-24 px-6 bg-navy relative border-t border-white/5">
         <div className="max-w-7xl mx-auto">
            <div className="text-center mb-16">
               <span className="text-gold text-xs font-bold uppercase tracking-widest">Semnătura Noastră</span>
               <h2 className="font-serif text-4xl mt-2 text-white">Intervenții signature</h2>
            </div>

            <div className="flex flex-col md:grid md:grid-cols-2 lg:flex lg:flex-row gap-4 h-auto lg:h-[600px]">
               
               {/* Card 1: Rinoplastie (Left) */}
               <div 
                 onClick={() => setSignatureActive('left')}
                 className={`
                   relative group overflow-hidden rounded-sm cursor-pointer border border-white/5 
                   h-[400px] lg:h-auto 
                   lg:transition-all lg:duration-700 lg:ease-in-out
                   lg:basis-0
                   ${signatureActive === 'left' ? 'lg:grow-[2]' : 'lg:grow-[1]'}
                 `}
               >
                  <Image 
                    src="/image2.jpg" 
                    alt="Rinoplastie" 
                    fill 
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className="object-cover transition-transform duration-700 group-hover:scale-110" 
                  />
                  <div className={`absolute inset-0 transition-colors duration-500 ${signatureActive === 'left' ? 'bg-navy/30' : 'bg-navy/60 group-hover:bg-navy/30'}`}></div>
                  <div className="absolute bottom-0 left-0 p-8 w-full">
                     <span className="text-gold text-[10px] uppercase tracking-widest mb-2 block">Față</span>
                     <h3 className="font-serif text-2xl text-white mb-2">Rinoplastie</h3>
                     <p className={`text-xs text-text-dim transform transition-all duration-500 ${signatureActive === 'left' ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4 group-hover:opacity-100 group-hover:translate-y-0'}`}>
                       Armonizare facială ultrasonică. Precizie milimetrică fără traume.
                     </p>
                  </div>
               </div>

               {/* Card 2: Sâni (Center) */}
               <div 
                 onClick={() => setSignatureActive('center')}
                 className={`
                   relative group overflow-hidden rounded-sm cursor-pointer border border-white/5 
                   h-[400px] lg:h-auto 
                   lg:transition-all lg:duration-700 lg:ease-in-out
                   lg:basis-0
                   ${signatureActive === 'center' ? 'lg:grow-[2]' : 'lg:grow-[1]'}
                   md:col-span-2 lg:col-span-auto
                 `}
               >
                  <Image 
                    src="/image3.jpg" 
                    alt="Augmentare Mamară" 
                    fill 
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className="object-cover transition-transform duration-700 group-hover:scale-110" 
                  />
                  <div className={`absolute inset-0 transition-colors duration-500 ${signatureActive === 'center' ? 'bg-navy/30' : 'bg-navy/60 group-hover:bg-navy/30'}`}></div>
                  <div className="absolute bottom-0 left-0 p-8 w-full">
                     <span className="text-gold text-[10px] uppercase tracking-widest mb-2 block">Corp</span>
                     <h3 className="font-serif text-3xl text-white mb-2">Augmentare Mamară</h3>
                     <p className={`text-sm text-text-dim transform transition-all duration-500 max-w-md ${signatureActive === 'center' ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4 group-hover:opacity-100 group-hover:translate-y-0'}`}>
                       Implanturi ergonomice de ultimă generație pentru un decolteu natural și rafinat.
                     </p>
                  </div>
               </div>

               {/* Card 3: Liposucție (Right) */}
               <div 
                 onClick={() => setSignatureActive('right')}
                 className={`
                   relative group overflow-hidden rounded-sm cursor-pointer border border-white/5 
                   h-[400px] lg:h-auto 
                   lg:transition-all lg:duration-700 lg:ease-in-out
                   lg:basis-0
                   ${signatureActive === 'right' ? 'lg:grow-[2]' : 'lg:grow-[1]'}
                 `}
               >
                  <Image 
                    src="/image4.jpg" 
                    alt="Liposucție HD" 
                    fill 
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className="object-cover transition-transform duration-700 group-hover:scale-110" 
                  />
                  <div className={`absolute inset-0 transition-colors duration-500 ${signatureActive === 'right' ? 'bg-navy/30' : 'bg-navy/60 group-hover:bg-navy/30'}`}></div>
                  <div className="absolute bottom-0 left-0 p-8 w-full">
                     <span className="text-gold text-[10px] uppercase tracking-widest mb-2 block">Siluetă</span>
                     <h3 className="font-serif text-2xl text-white mb-2">Liposucție HD</h3>
                     <p className={`text-xs text-text-dim transform transition-all duration-500 ${signatureActive === 'right' ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4 group-hover:opacity-100 group-hover:translate-y-0'}`}>
                       Sculptura tridimensională a corpului. Definire atletică.
                     </p>
                  </div>
               </div>

            </div>
         </div>
      </section>

      {/* --- BEAUTY GALLERY (UPDATED Responsive Section) --- */}
      <section id="gallery" className="bg-navy-light overflow-hidden">
        
        {/* === MOBILE VIEW (Scroll Snap) === */}
        <div className="md:hidden relative h-[60vh] w-full bg-navy">
            {/* Scrollable Track */}
            <div 
              ref={scrollRef}
              onScroll={handleScroll}
              className="flex w-full h-full overflow-x-scroll snap-x snap-mandatory"
              style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
            >
              {/* Internal style to hide scrollbar on Chrome/Safari */}
              <style jsx>{`
                div::-webkit-scrollbar { display: none; }
              `}</style>

              {mobileImages.map((img, idx) => (
                <div key={idx} className="w-full flex-shrink-0 h-full relative snap-center">
                  <Image 
                    src={img.src} 
                    alt={img.alt} 
                    fill 
                    sizes="100vw"
                    className="object-cover" 
                    priority={idx === 0}
                  />
                  {/* Gradient Overlay for Dots Visibility */}
                  <div className="absolute inset-0 bg-gradient-to-t from-navy/90 via-transparent to-transparent pointer-events-none" />
                </div>
              ))}

              {/* Last Slide: CTA */}
              <div className="w-full flex-shrink-0 h-full relative snap-center bg-navy flex flex-col items-center justify-center p-8 text-center">
                  <h3 className="font-serif text-3xl text-white mb-4">Descoperă Perfecțiunea</h3>
                  <a href="#contact" className="text-gold border-b border-gold pb-1 text-lg uppercase tracking-widest">
                    Vezi Portofoliul Complet
                  </a>
              </div>
            </div>

            {/* Dots Indicator */}
            <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex gap-2 z-20">
              {mobileImages.map((_, idx) => (
                <div 
                  key={idx} 
                  className={`h-1.5 rounded-full transition-all duration-300 shadow-sm ${
                    activeSlide === idx ? 'w-6 bg-gold' : 'w-1.5 bg-white/30'
                  }`}
                />
              ))}
              <div className={`h-1.5 rounded-full transition-all duration-300 shadow-sm ${
                    activeSlide === mobileImages.length ? 'w-6 bg-gold' : 'w-1.5 bg-white/30'
              }`} />
            </div>

            {/* Mobile Section Title */}
            <div className="absolute top-6 left-6 z-20 pointer-events-none">
               <h2 className="text-white font-serif text-2xl drop-shadow-md">Rezultate</h2>
            </div>
        </div>

        {/* === DESKTOP VIEW (Grid) === */}
        <div className="hidden md:block py-24 px-6 max-w-7xl mx-auto">
           <div className="flex justify-between items-end mb-12">
              <h2 className="font-serif text-3xl md:text-4xl">Rezultate & Estetică</h2>
              <a href="#contact" className="text-gold text-xs uppercase tracking-widest hover:underline">Vezi Portofoliul Complet</a>
           </div>
           
           <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="space-y-8">
                 <div className="relative h-[400px] w-full rounded-sm overflow-hidden group">
                    <Image src="/image5.jpg" alt="Gallery 1" fill sizes="33vw" className="object-cover hover:scale-105 transition-transform duration-700" />
                 </div>
                 <div className="relative h-[300px] w-full rounded-sm overflow-hidden group">
                    <Image src="/image6.jpg" alt="Gallery 2" fill sizes="33vw" className="object-cover hover:scale-105 transition-transform duration-700" />
                 </div>
              </div>
              <div className="space-y-8 md:pt-16">
                 <div className="relative h-[300px] w-full rounded-sm overflow-hidden group">
                    <Image src="/image8.jpg" alt="Gallery 3" fill sizes="33vw" className="object-cover hover:scale-105 transition-transform duration-700" />
                 </div>
                 <div className="relative h-[400px] w-full rounded-sm overflow-hidden group">
                    <Image src="/image9.jpg" alt="Gallery 4" fill sizes="33vw" className="object-cover hover:scale-105 transition-transform duration-700" />
                 </div>
              </div>
              <div className="space-y-8">
                 <div className="relative h-[400px] w-full rounded-sm overflow-hidden group">
                    <Image src="/image10.jpg" alt="Gallery 5" fill sizes="33vw" className="object-cover hover:scale-105 transition-transform duration-700" />
                 </div>
                 <div className="relative h-[300px] w-full rounded-sm overflow-hidden group">
                    <div className="absolute inset-0 bg-navy flex items-center justify-center border border-white/5 hover:border-gold/30 transition-colors cursor-pointer">
                       <span className="text-gold font-serif italic text-2xl">Vezi mai mult</span>
                    </div>
                 </div>
              </div>
           </div>
        </div>
      </section>

      {/* --- VIP EXPERIENCE (Image + Text) --- */}
      <section id="vip" className="py-24 px-6 bg-navy relative">
         <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-16 items-center">
            <div className="relative h-[600px] w-full rounded-sm overflow-hidden border-l-4 border-gold">
               <Image 
                 src="/image7.jpg" 
                 alt="VIP Privacy & Exclusivity" 
                 fill 
                 sizes="(max-width: 768px) 100vw, 50vw"
                 className="object-cover hover:scale-105 transition-all duration-700" 
               />
               <div className="absolute inset-0 bg-gradient-to-t from-navy via-transparent to-transparent"></div>
               <div className="absolute bottom-8 left-8">
                  <p className="font-serif text-3xl text-white">Standardul VIP</p>
               </div>
            </div>
            
            <div>
               <span className="text-gold text-xs font-bold uppercase tracking-[0.3em] mb-6 block">Exclusivitate</span>
               <h2 className="font-serif text-4xl md:text-5xl mb-8 leading-none text-white">Confidențialitate <br/>& Lux.</h2>
               <p className="text-text-dim text-sm leading-relaxed mb-8">
                 Clinica Dr. Dameh este sanctuarul celor care apreciază discreția. Oferim un circuit complet privat pentru personalități publice, asigurând liniștea și confortul dumneavoastră.
               </p>
               
               <div className="space-y-6">
                  <div className="flex gap-4">
                     <div className="w-12 h-12 bg-white/5 rounded-full flex items-center justify-center shrink-0 border border-white/10">
                        <i className="fas fa-user-secret text-gold"></i>
                     </div>
                     <div>
                        <h4 className="text-white font-bold text-sm uppercase tracking-wide mb-1">NDA & Confidențialitate</h4>
                        <p className="text-xs text-text-dim">Semnarea acordurilor de confidențialitate la cerere.</p>
                     </div>
                  </div>
                  <div className="flex gap-4">
                     <div className="w-12 h-12 bg-white/5 rounded-full flex items-center justify-center shrink-0 border border-white/10">
                        <i className="fas fa-clock text-gold"></i>
                     </div>
                     <div>
                        <h4 className="text-white font-bold text-sm uppercase tracking-wide mb-1">Flexibilitate Totală</h4>
                        <p className="text-xs text-text-dim">Programări în afara orelor de lucru pentru discreție maximă.</p>
                     </div>
                  </div>
               </div>
            </div>
         </div>
      </section>

      {/* --- SERVICES LIST (Compact) --- */}
      <section className="py-24 px-6 bg-navy-light border-y border-white/5">
         <div className="max-w-5xl mx-auto">
            <div className="text-center mb-12">
               <h2 className="font-serif text-3xl text-white">Catalog Complet</h2>
            </div>
            
            <div className="flex justify-center gap-4 mb-12 flex-wrap">
               {['san', 'corp', 'fata'].map((tab) => (
                 <button 
                   key={tab}
                   onClick={() => setActiveTab(tab as any)}
                   className={`px-6 py-2 text-xs font-bold uppercase tracking-widest border transition-all ${activeTab === tab ? 'border-gold text-gold bg-gold/10' : 'border-white/10 text-text-dim hover:border-white/30'}`}
                 >
                   {tab === 'san' ? 'Estetica Sânului' : tab === 'fata' ? 'Estetica Facială' : 'Corp'}
                 </button>
               ))}
            </div>

            <div className="grid md:grid-cols-2 gap-4">
               {services[activeTab].map((item, idx) => (
                 <div key={idx} className="flex justify-between items-center p-6 bg-navy border border-white/5 hover:border-gold/30 transition-all cursor-pointer group">
                    <div>
                       <h4 className="text-lg font-serif text-white group-hover:text-gold transition-colors">{item.name}</h4>
                       <p className="text-xs text-text-dim mt-1">{item.desc}</p>
                    </div>
                    <div className="w-8 h-8 rounded-full border border-white/10 flex items-center justify-center group-hover:bg-gold group-hover:text-navy transition-all">
                       <i className="fas fa-plus text-xs"></i>
                    </div>
                 </div>
               ))}
            </div>
         </div>
      </section>

      {/* --- CONTACT / BOOKING --- */}
      <section id="contact" className="py-24 px-6 bg-navy relative">
         <div className="max-w-4xl mx-auto">
            <div className="bg-gradient-to-br from-navy-lighter to-navy border border-white/5 p-8 md:p-16 rounded-sm shadow-2xl relative overflow-hidden">
               {/* Decorative Circle */}
               <div className="absolute -top-24 -right-24 w-64 h-64 border border-gold/10 rounded-full"></div>
               
               <div className="text-center mb-12 relative z-10">
                  <h2 className="font-serif text-4xl text-white mb-4">Programează o vizită</h2>
                  <p className="text-text-dim text-sm max-w-md mx-auto">
                    Completează formularul pentru a intra în contact cu asistentul personal al Dr. Dameh.
                  </p>
               </div>

               <form className="space-y-8 relative z-10">
                  <div className="grid md:grid-cols-2 gap-8">
                     <div className="group">
                        <label className="text-[10px] uppercase font-bold text-gold mb-2 block tracking-widest">Nume Complet</label>
                        <input type="text" className="w-full bg-navy border-b border-white/10 p-3 text-white focus:border-gold outline-none transition-colors" placeholder="Numele dumneavoastră" />
                     </div>
                     <div className="group">
                        <label className="text-[10px] uppercase font-bold text-gold mb-2 block tracking-widest">Telefon</label>
                        <input type="tel" className="w-full bg-navy border-b border-white/10 p-3 text-white focus:border-gold outline-none transition-colors" placeholder="+40..." />
                     </div>
                  </div>
                  
                  <div className="group">
                     <label className="text-[10px] uppercase font-bold text-gold mb-2 block tracking-widest">Mesaj</label>
                     <textarea rows={3} className="w-full bg-navy border-b border-white/10 p-3 text-white focus:border-gold outline-none transition-colors resize-none" placeholder="Detalii despre procedură..."></textarea>
                  </div>

                  <button className="w-full bg-gold hover:bg-white text-navy font-bold py-5 uppercase tracking-[0.2em] text-xs transition-all shadow-glow mt-8">
                    Trimite Solicitarea
                  </button>
               </form>
            </div>
         </div>
      </section>

      {/* --- FOOTER (4 COLUMNS) --- */}
      <footer className="bg-navy border-t border-white/5 pt-16 pb-8 px-6">
         <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
            
            {/* Col 1: Logo & Brand */}
            <div>
               <div className="relative h-16 w-48 mb-4">
                  <Image src="/logo.png" alt="Dr. Dameh" fill sizes="200px" className="object-contain object-left" />
               </div>
               <p className="text-sm text-text-dim italic">Perfectiunea este doar un detaliu.</p>
            </div>

            {/* Col 2: Contact Info */}
            <div className="space-y-4">
               <h4 className="text-gold text-xs font-bold uppercase tracking-widest mb-4">Contact</h4>
               <div className="flex items-start gap-3">
                  <i className="fas fa-phone text-gold mt-1"></i>
                  <p className="text-sm text-text-dim hover:text-white transition-colors">
                    <a href="tel:+40745539109">+4 0745 539 109</a>
                  </p>
               </div>
               <div className="flex items-start gap-3">
                  <i className="fas fa-envelope text-gold mt-1"></i>
                  <p className="text-sm text-text-dim hover:text-white transition-colors">
                    <a href="mailto:pascal@drdameh.ro">pascal@drdameh.ro</a>
                  </p>
               </div>
               <div className="flex items-start gap-3">
                  <i className="fas fa-map-marker-alt text-gold mt-1"></i>
                  <p className="text-sm text-text-dim">
                    Bulevardul Primăverii 19,<br/>Sector 1, București
                  </p>
               </div>
            </div>

            {/* Col 3: Map Iframe */}
            <div className="h-48 md:h-full w-full rounded-sm overflow-hidden border border-white/10 relative">
               <iframe 
                 src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2706.412136072362!2d26.087052876047967!3d44.46814887107514!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x40b1f99f82c73e05%3A0x10e0b9233623d632!2sClinica%20Estetica%20-%20Dr.%20Pascal%20Dameh!5e1!3m2!1sro!2sro!4v1769278656737!5m2!1sro!2sro" 
                 width="100%" 
                 height="100%" 
                 style={{border:0}} 
                 allowFullScreen 
                 loading="lazy" 
                 referrerPolicy="no-referrer-when-downgrade"
                 className="absolute inset-0 opacity-70 hover:opacity-100 transition-opacity"
               ></iframe>
            </div>

            {/* Col 4: Navigation */}
            <div>
               <h4 className="text-gold text-xs font-bold uppercase tracking-widest mb-4">Navigare</h4>
               <ul className="space-y-3 text-sm text-text-dim">
                  <li><a href="#" className="hover:text-white transition-colors">Acasă</a></li>
                  <li><a href="#about" className="hover:text-white transition-colors">Despre Dr. Dameh</a></li>
                  <li><a href="#signature" className="hover:text-white transition-colors">Proceduri</a></li>
                  <li><a href="#gallery" className="hover:text-white transition-colors">Galerie Foto</a></li>
                  <li><a href="#contact" className="hover:text-white transition-colors">Programare</a></li>
               </ul>
            </div>
         </div>

         {/* --- BOTTOM BAR --- */}
         <div className="border-t border-white/5 pt-8 flex flex-col items-center gap-4 text-[10px] uppercase tracking-widest text-white/30">
            <p>© 2026 Dr. Ghassan Pascal Dameh</p>
            <div className="flex items-center gap-2">
               <span>Crafted in the clouds by</span>
               <div className="relative h-4 w-12 opacity-50 hover:opacity-100 transition-opacity">
                  <Image src="/skyro.png" alt="SkyRo" fill sizes="50px" className="object-contain" />
               </div>
            </div>
         </div>
      </footer>

    </div>
  )
}

export default Home
