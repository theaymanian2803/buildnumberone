import React from 'react'
import { ArrowRight } from 'lucide-react'

function Hero() {
  return (
    // 'mb-20' provides a clear physical gap so it never touches the product grid
    <section className="relative w-full px-4 md:px-12 py-6 bg-[#E5E5E1] mb-20">
      <div className="max-w-[1800px] mx-auto">
        {/* - lg:h-[650px]: Sets a strict vertical limit on desktop.
          - overflow-hidden: Ensures no scaling or content can overlap the next section.
        */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-6 lg:h-[650px] w-full overflow-hidden">
          {/* LEFT COLUMN: Main Hero Card */}
          <div className="lg:col-span-8 relative group rounded-[2.5rem] overflow-hidden shadow-2xl h-[450px] lg:h-full">
            <img
              src="https://images.unsplash.com/photo-1621985499238-698dfd45b017?q=80&w=987&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
              alt="Sony FX 2"
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
            />
            {/* Darker gradient to ensure text readability */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent p-8 md:p-12 flex flex-col justify-end">
              <h2 className="text-white text-5xl md:text-7xl lg:text-8xl font-black tracking-tighter mb-4">
                SONY FX 2.
              </h2>
              <p className="text-zinc-200 text-base md:text-lg font-medium mb-8 max-w-md">
                Capturezz l'impossible. Le future es a la la.
              </p>
              <div className="flex flex-wrap items-center gap-6">
                <button className="flex items-center gap-3 px-8 py-4 bg-[#E31212] hover:bg-red-700 text-white rounded-full text-xs font-black uppercase tracking-[0.2em] transition-all active:scale-95 shadow-lg">
                  Achetez maintenant <ArrowRight size={18} />
                </button>
                {/* Carousel Indicators */}
                <div className="flex gap-2 items-center">
                  <div className="w-8 h-1.5 bg-white rounded-full"></div>
                  <div className="w-1.5 h-1.5 bg-white/40 rounded-full"></div>
                  <div className="w-1.5 h-1.5 bg-white/40 rounded-full"></div>
                  <div className="w-1.5 h-1.5 bg-white/40 rounded-full"></div>
                </div>
              </div>
            </div>
          </div>

          {/* RIGHT COLUMN: Stacked Side Cards */}
          <div className="lg:col-span-4 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 lg:grid-rows-2 gap-4 lg:gap-6 lg:h-full">
            {/* TOP CARD: Accessories */}
            <div className="relative group rounded-[2.5rem] overflow-hidden shadow-xl h-[320px] lg:h-full">
              <img
                src="https://plus.unsplash.com/premium_photo-1709371824843-2b72258fbd71?q=80&w=1567&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
                alt="Tripods"
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute top-6 right-6 bg-black/60 backdrop-blur-md text-white text-[10px] font-black px-4 py-2 rounded-full uppercase">
                292 Products
              </div>
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent p-8 flex flex-col justify-end">
                <span className="text-red-500 text-[10px] font-black uppercase tracking-[0.3em] mb-2">
                  Accessories
                </span>
                <h3 className="text-white text-xl md:text-2xl font-bold leading-tight mb-4">
                  Des prix imbattables sur nos trépieds.
                </h3>
                <button className="flex items-center gap-2 w-fit px-6 py-3 bg-[#E31212] hover:bg-red-700 text-white rounded-full text-[10px] font-black uppercase tracking-widest transition-all">
                  Découvrir <ArrowRight size={14} />
                </button>
              </div>
            </div>

            {/* BOTTOM CARD: DJI Osmo */}
            <div className="relative group rounded-[2.5rem] overflow-hidden shadow-xl h-[320px] lg:h-full">
              <img
                src="https://plus.unsplash.com/premium_photo-1710409625297-2ca61f4ea5b1?q=80&w=1470&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
                alt="DJI Osmo"
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute top-6 right-6 bg-black/60 backdrop-blur-md text-white text-[10px] font-black px-4 py-2 rounded-full uppercase">
                521 Products
              </div>
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent p-8 flex flex-col justify-end">
                <h3 className="text-white text-xl md:text-2xl font-bold leading-tight mb-4">
                  Découvrez la nouvelle camera 360 de DJI.
                </h3>
                <button className="flex items-center gap-2 w-fit px-6 py-3 bg-[#E31212] hover:bg-red-700 text-white rounded-full text-[10px] font-black uppercase tracking-widest transition-all">
                  Découvrir <ArrowRight size={14} />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Hero
