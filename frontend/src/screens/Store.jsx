import React, { useState, useEffect } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import Grid from './../components/Grid'
import { useGetProductsQuery } from './../slices/productSlice'
import Pagination from './../components/Pagination'
import { X, Search } from 'lucide-react'

function Store() {
  const { pageNumber, keyword: urlKeyword } = useParams()
  const navigate = useNavigate()

  const { data, isLoading, error } = useGetProductsQuery({
    keyword: urlKeyword,
    pageNumber,
  })

  const [showFilters, setShowFilters] = useState(false)
  const [selectedCategory, setSelectedCategory] = useState('All')
  const [priceRange, setPriceRange] = useState(50000)
  const [searchInput, setSearchInput] = useState(urlKeyword || '')

  useEffect(() => {
    setSearchInput(urlKeyword || '')
  }, [urlKeyword])

  const handleSearchSubmit = (e) => {
    e.preventDefault()
    if (searchInput.trim()) {
      navigate(`/search/${searchInput.trim()}`)
    } else {
      navigate('/store')
    }
  }

  const handleReset = () => {
    setSelectedCategory('All')
    setPriceRange(50000)
    setSearchInput('')
    navigate('/store')
  }

  if (isLoading)
    return (
      <div className="flex justify-center items-center h-screen bg-[#E5E5E1] text-zinc-900 font-serif italic animate-pulse text-2xl">
        Accessing Archive...
      </div>
    )

  const categories = ['All', ...new Set(data?.products?.map((item) => item.category) || [])]
  const filteredProducts = data?.products?.filter((item) => {
    const matchesCategory = selectedCategory === 'All' || item.category === selectedCategory
    const matchesPrice = item.price <= priceRange
    return matchesCategory && matchesPrice
  })

  return (
    <div className="min-h-screen bg-[#E5E5E1] selection:bg-zinc-300 transition-colors duration-500 overflow-x-hidden">
      {/* MOBILE OVERLAY */}
      <div
        className={`fixed inset-0 bg-black/40 backdrop-blur-md z-[130] transition-opacity duration-500 xl:hidden ${
          showFilters ? 'opacity-100 visible' : 'opacity-0 invisible'
        }`}
        onClick={() => setShowFilters(false)}
      />

      <div className="max-w-[1800px] mx-auto px-6 md:px-12 pt-32 md:pt-44 pb-32">
        {/* HEADER */}
        <header className="flex flex-col xl:flex-row justify-between items-center xl:items-end mb-20 gap-10">
          <div className="border-t-4 xl:border-t-0 xl:border-l-[10px] border-zinc-900 pt-6 xl:pt-0 xl:pl-8 text-center xl:text-left">
            <span className="text-zinc-500 text-[10px] uppercase tracking-[0.6em] font-black block mb-4">
              Collection Detail
            </span>
            <h1 className="text-7xl md:text-6xl font-serif italic tracking-tighter text-zinc-900 leading-[0.8]">
              The <span className="not-italic font-sans font-black uppercase">Store</span>
            </h1>
          </div>

          <button
            onClick={() => setShowFilters(!showFilters)}
            className="group flex items-center gap-4 bg-white shadow-2xl border border-white text-zinc-900 px-10 py-6 rounded-full text-[10px] font-black uppercase tracking-[0.2em] hover:bg-zinc-900 hover:text-white transition-all duration-500 active:scale-95 z-[120]">
            <div
              className={`w-2 h-2 rounded-full transition-colors ${
                showFilters
                  ? 'bg-green-500 shadow-[0_0_8px_rgba(34,197,94,0.8)]'
                  : 'bg-zinc-300 group-hover:bg-white'
              }`}
            />
            {showFilters ? 'Collapse Filters' : 'Expand Filters'}
          </button>
        </header>

        <div className="flex flex-col xl:flex-row gap-0 xl:gap-16 relative">
          {/* SIDEBAR */}
          <aside
            className={`
            fixed xl:sticky top-0 xl:top-44 left-0 
            h-full xl:h-fit w-full z-[140] xl:z-10 
            flex items-center justify-center xl:block
            transition-all duration-700 ease-[cubic-bezier(0.23,1,0.32,1)]
            ${
              showFilters
                ? 'xl:w-[380px] opacity-100 translate-y-0 xl:translate-x-0 visible'
                : 'xl:w-0 opacity-0 translate-y-10 xl:translate-y-0 xl:-translate-x-20 invisible pointer-events-none'
            }
          `}>
            <div className="absolute top-10 right-10 xl:hidden">
              <button
                onClick={() => setShowFilters(false)}
                className="p-4 bg-white/20 hover:bg-white/40 backdrop-blur-xl text-zinc-900 rounded-full transition-all">
                <X size={28} />
              </button>
            </div>

            <div className="w-[90%] max-w-[450px] xl:w-full p-0">
              <div className="bg-white p-8 md:p-10 rounded-[3.5rem] border border-white shadow-[0_30px_100px_rgba(0,0,0,0.15)] xl:shadow-sm">
                <div className="flex justify-between items-center mb-10">
                  <span className="text-[10px] font-black uppercase tracking-widest text-zinc-400">
                    Inventory
                  </span>
                  <span className="text-xl font-serif italic text-zinc-900">
                    {filteredProducts?.length} Items
                  </span>
                </div>

                <div className="space-y-10">
                  <div>
                    <label className="block text-[13px] font-black uppercase tracking-widest mb-4 text-zinc-900">
                      Search Cameras
                    </label>
                    <div className="relative">
                      <form onSubmit={handleSearchSubmit}>
                        <input
                          type="text"
                          value={searchInput}
                          onChange={(e) => setSearchInput(e.target.value)}
                          placeholder="Keywords..."
                          className="w-full bg-transparent border-b-2 border-zinc-100 py-3 font-bold text-zinc-900 outline-none focus:border-zinc-900 transition-all text-center xl:text-left"
                        />
                      </form>
                      <Search
                        className="absolute right-0 top-1/2 -translate-y-1/2 text-zinc-300"
                        size={16}
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-[14px] font-black uppercase tracking-widest mb-4 text-zinc-900">
                      Categorization
                    </label>
                    <select
                      value={selectedCategory}
                      onChange={(e) => setSelectedCategory(e.target.value)}
                      className="w-full bg-zinc-50 border-none p-5 rounded-2xl text-[14px] font-black uppercase tracking-widest text-zinc-900 outline-none cursor-pointer text-center appearance-none">
                      {categories.map((cat, i) => (
                        <option key={i} value={cat}>
                          {cat}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <div className="flex justify-between items-center mb-6">
                      <label className="text-[14px] font-black uppercase tracking-widest text-zinc-900">
                        Price Ceiling
                      </label>
                      <span className="text-[14px] font-black bg-zinc-900 text-white px-4 py-1.5 rounded-full">
                        MAD {priceRange}
                      </span>
                    </div>
                    <input
                      type="range"
                      min="30"
                      max="50000"
                      step="10"
                      value={priceRange}
                      onChange={(e) => setPriceRange(Number(e.target.value))}
                      className="w-full h-1.5 bg-zinc-100 rounded-lg appearance-none cursor-pointer accent-zinc-900"
                    />
                  </div>
                </div>

                <button
                  onClick={handleReset}
                  className="w-full mt-10 pt-8 border-t border-zinc-50 text-[13px] font-black uppercase tracking-[0.3em] text-gray-700 hover:text-red-500 transition-colors">
                  Reset Parameters
                </button>
              </div>
            </div>
          </aside>

          {/* MAIN GRID */}
          <main className="flex-1 transition-all duration-700 ease-[cubic-bezier(0.23,1,0.32,1)]">
            {filteredProducts?.length > 0 ? (
              <div className="space-y-20">
                <Grid products={filteredProducts} isExpanded={!showFilters} />

                <div className="flex justify-center pt-20 border-t border-zinc-200">
                  <Pagination pages={data.pages} page={data.page} keyword={urlKeyword || ''} />
                </div>
              </div>
            ) : (
              <div className="py-40 bg-white/30 rounded-[4rem] border-2 border-dashed border-zinc-200 text-center">
                <p className="text-zinc-400 font-serif italic text-2xl">
                  No entries found in archive.
                </p>
              </div>
            )}
          </main>
        </div>
      </div>
    </div>
  )
}

export default Store
