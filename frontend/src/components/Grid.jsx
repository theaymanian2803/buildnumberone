import React from 'react'
import ProductGrid from './ProductGrid'

function Grid({ products, isExpanded }) {
  return (
    <div
      className={`
        md:mt-8 grid gap-x-8 gap-y-4 transition-all duration-700 ease-[cubic-bezier(0.23,1,0.32,1)]
        grid-cols-1 
        sm:grid-cols-2 
        ${isExpanded ? 'xl:grid-cols-4' : 'xl:grid-cols-3'}
      `}>
      {products.map((product) => (
        <ProductGrid key={product._id} product={product} />
      ))}
    </div>
  )
}

export default Grid
