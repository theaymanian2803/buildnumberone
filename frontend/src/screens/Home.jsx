import React from 'react'
import Grid from './../components/Grid'
import Hero from './../components/Hero'
import { Link } from 'react-router-dom'
import { useGetProductsForHomeQuery } from './../slices/productSlice'
import { ArrowRight } from 'lucide-react'

function Home() {
  const { data: products, isLoading, error } = useGetProductsForHomeQuery()

  if (isLoading) {
    return (
      <div className="min-h-screen bg-[#F9F9F7] flex items-center justify-center font-serif italic text-zinc-400">
        Accessing Collection...
      </div>
    )
  }

  if (error) {
    return (
      <div className="min-h-screen bg-white flex items-center justify-center p-10">
        <div className="text-center">
          <p className="text-red-500 uppercase tracking-[0.3em] text-[12px] font-bold">
            Archive Error
          </p>
          <p className="text-zinc-400 text-[12px] mt-2 font-mono">{error.message}</p>
        </div>
      </div>
    )
  }

  const sonyItems = products?.filter((item) => item.category?.toLowerCase() === 'sony').slice(0, 4)
  const labItems = products?.filter((item) => item.category?.toLowerCase() !== 'sony').slice(0, 4)

  return (
    <div className="min-h-screen bg-[#F9F9F7] text-zinc-900 selection:bg-zinc-200 pb-20">
      {/* 1. HERO SECTION - Padding reduced from pb-32 to pb-12 */}
      <Hero />

      {/* 2. PRODUCT GRIDS - mt-10 and space-y-20 (previously mt-40 and space-y-40) */}
      <div className="max-w-[1800px] mx-auto px-6 md:px-12 mt-10 space-y-24">
        {/* Section 1 */}
        <section>
          <div className="flex items-baseline justify-between mb-10">
            <h2 className="font-serif italic text-5xl md:text-7xl text-zinc-900 tracking-tighter leading-none">
              sony
            </h2>
            <span className="text-[10px] font-black uppercase tracking-[0.5em] text-zinc-300">
              Drop 01
            </span>
          </div>
          <Grid products={sonyItems} />
        </section>

        {/* Section 2 */}
        <section>
          <div className="flex items-baseline justify-between mb-10">
            <h2 className="font-serif text-5xl md:text-7xl text-zinc-900 tracking-tighter leading-none">
              camera <span className="italic font-light text-zinc-600">Laboratory</span>
            </h2>
            <Link
              to="/store"
              className="group flex items-center gap-2 text-[10px] font-black uppercase tracking-[0.4em] text-zinc-400 hover:text-zinc-900 transition-colors">
              View All
              <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>
          <Grid products={labItems?.length > 0 ? labItems : products?.slice(0, 4)} />
        </section>
      </div>
    </div>
  )
}

export default Home
