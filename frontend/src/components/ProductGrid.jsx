import React, { useMemo } from 'react'
import Rating from './Rating'
import { Link } from 'react-router-dom'

function ProductGrid(props) {
  const { _id, name, price, images, rating, numReviews } = props.product

  // --- Configuration ---
  // This automatically switches between your local server and your Render server
  const baseUrl = useMemo(() => {
    return window.location.hostname === 'localhost'
      ? 'http://localhost:5000'
      : 'https://fullstack-project-scaling.onrender.com'
  }, [])

  // --- Robust Image Helper ---
  const getImageUrl = (img) => {
    if (!img) return ''

    let cleanPath = img

    // 1. If path contains localhost, extract just the folder path (e.g. /uploads/...)
    if (typeof img === 'string' && img.includes('localhost')) {
      const match = img.match(/:\d+(\/.*)/)
      if (match && match[1]) {
        cleanPath = match[1]
      }
    }

    // 2. If it's a real external URL (like Cloudinary), return it as is
    if (cleanPath.startsWith('http') && !cleanPath.includes('localhost')) {
      return cleanPath
    }

    // 3. Construct the final URL using the automatic baseUrl
    const sanitizedBase = baseUrl.endsWith('/') ? baseUrl.slice(0, -1) : baseUrl
    const sanitizedPath = cleanPath.startsWith('/') ? cleanPath : `/${cleanPath}`

    return `${sanitizedBase}${sanitizedPath}`
  }

  return (
    <Link
      to={`/product/${_id}`}
      className="group flex flex-col w-full bg-transparent transition-all duration-500 mb-12">
      {/* Studio Image Backdrop */}
      <div className="relative aspect-3/2 w-full overflow-hidden bg-white border border-zinc-200/60 flex items-center justify-center p-6 md:p-10">
        {images && images.length > 0 && (
          <img
            src={getImageUrl(images[0])}
            alt={name}
            className="w-full h-full object-contain transition-transform duration-[1.5s] cubic-bezier(0.4, 0, 0.2, 1) group-hover:scale-110"
          />
        )}

        {/* Minimal ID Badge */}
        <div className="absolute top-6 left-6">
          <span className="text-[10px] font-black uppercase tracking-[0.3em] text-black bg-white px-2 py-1 border border-black/10">
            ID_{_id.slice(-4)}
          </span>
        </div>
      </div>

      {/* Editorial Content Block */}
      <div className="pt-6 flex flex-col">
        {/* Header: Price and Condition */}
        <div className="flex justify-between items-start mb-3">
          <div className="flex flex-col">
            <span className="text-black font-serif italic text-2xl leading-none">
              ${price.toLocaleString()}
            </span>
          </div>
          <span className="text-[12px] font-bold uppercase tracking-widest text-gray-700 group-hover:text-black transition-colors">
            Available
          </span>
        </div>

        {/* Product Title */}
        <h3 className="text-black font-serif italic text-2xl md:text-[20px] tracking-tighter leading-tight border-t border-black/5 pt-4 transition-all duration-500 group-hover:pl-2">
          {name}
        </h3>

        {/* Metadata Footer */}
        <div className="mt-6 flex items-center justify-between border-b border-black pb-4">
          <div className="flex items-center gap-4">
            <div className="opacity-80 scale-75 origin-left">
              <Rating value={rating} />
            </div>
            <span className="text-[10px] text-black font-black uppercase tracking-[0.2em]">
              {numReviews} reviews
            </span>
          </div>

          {/* Action Indicator */}
          <div className="h-2 w-2 rounded-full bg-black scale-0 group-hover:scale-100 transition-transform duration-300"></div>
        </div>
      </div>
    </Link>
  )
}

export default ProductGrid
