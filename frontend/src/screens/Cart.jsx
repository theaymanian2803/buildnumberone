import React, { useMemo } from 'react'
import { Plus, Tag, X, ShieldCheck } from 'lucide-react'
import { useDispatch, useSelector } from 'react-redux'
import { Link, useNavigate } from 'react-router-dom'
import { addToCart, removeItem } from './../slices/cartSlice'

const addDecimals = (num) => {
  return (Math.round(num * 100) / 100).toFixed(2)
}

export default function CartScreen() {
  const navigate = useNavigate()
  const dispatch = useDispatch()

  const { cartItems } = useSelector((state) => state.cart)

  // --- 1. Automatic URL Switcher ---
  // Determines if we are on Localhost or Render
  const baseUrl = useMemo(() => {
    return window.location.hostname === 'localhost'
      ? 'http://localhost:5000'
      : 'https://fullstack-project-scaling.onrender.com'
  }, [])

  // --- 2. Robust Image Helper ---
  const getImageUrl = (img) => {
    if (!img) return ''

    let cleanPath = img

    // If path contains localhost, extract just the folder path
    if (typeof img === 'string' && img.includes('localhost')) {
      const match = img.match(/:\d+(\/.*)/)
      if (match && match[1]) {
        cleanPath = match[1]
      }
    }

    // If it's a real external URL (like Cloudinary), return it as is
    if (cleanPath.startsWith('http') && !cleanPath.includes('localhost')) {
      return cleanPath
    }

    // Construct final URL
    const sanitizedBase = baseUrl.endsWith('/') ? baseUrl.slice(0, -1) : baseUrl
    const sanitizedPath = cleanPath.startsWith('/') ? cleanPath : `/${cleanPath}`

    return `${sanitizedBase}${sanitizedPath}`
  }

  const addToCartHandler = (item, selectedQty) => {
    const quantityDifference = Number(selectedQty) - Number(item.qty)
    dispatch(addToCart({ ...item, qty: quantityDifference }))
  }

  const removeFromCartHandler = (id) => {
    dispatch(removeItem(id))
  }

  const itemsPrice = cartItems.reduce((acc, item) => acc + item.price * item.qty, 0)
  const shippingThreshold = 100
  const remainingForFreeShipping = Math.max(0, shippingThreshold - itemsPrice)
  const progressPercent = Math.min(100, (itemsPrice / shippingThreshold) * 100)

  const checkoutHandler = () => {
    navigate('/login?redirect=/shipping')
  }

  return (
    <div className="min-h-screen bg-[#F8F7F5] text-[#1A1A1A] font-sans">
      <div className="h-24 md:h-32" />

      <div className="max-w-[1400px] mx-auto px-6 md:px-12 pb-24">
        {/* Header */}
        <div className="flex justify-between items-end mb-12 pb-6 border-b border-zinc-200">
          <div>
            <h1 className="text-4xl md:text-5xl font-medium tracking-tight mb-2">Cart</h1>
            <div className="flex items-center gap-4 text-sm text-zinc-500">
              <span className="font-bold text-zinc-900">{cartItems.length} Items</span>
              <span>•</span>
              <span className="italic font-serif">Selection remains reserved for 60 mins.</span>
            </div>
          </div>
          <Link
            to="/"
            className="hidden md:flex items-center gap-2 px-6 py-2 border border-zinc-300 rounded-full text-[10px] font-black uppercase tracking-widest hover:bg-white transition-all shadow-sm">
            <X size={14} /> Close
          </Link>
        </div>

        <div className="flex flex-col xl:flex-row gap-16">
          <div className="flex-1">
            {cartItems.length === 0 ? (
              <div className="text-center py-20 bg-white rounded-[2.5rem]">
                <h2 className="text-2xl font-serif italic mb-4">Your cart is empty</h2>
                <Link
                  to="/"
                  className="text-xs font-bold uppercase tracking-widest border-b border-black pb-1">
                  Continue Shopping
                </Link>
              </div>
            ) : (
              <div className="space-y-6">
                {cartItems.map((item) => (
                  <div
                    key={item._id}
                    className="relative flex flex-col md:flex-row gap-8 items-center bg-white p-8 rounded-[2.5rem] shadow-sm border border-zinc-50 transition-all hover:shadow-md group">
                    {/* Image - Uses getImageUrl helper */}
                    <div className="w-full md:w-48 h-56 shrink-0 rounded-2xl overflow-hidden bg-[#F2F2F0]">
                      <img
                        src={getImageUrl(
                          item.images && item.images[1] ? item.images[1] : item.image
                        )}
                        alt={item.name}
                        className="w-full h-full object-cover mix-blend-multiply opacity-90 group-hover:opacity-100 transition-opacity"
                      />
                    </div>

                    <div className="flex-1 flex flex-col h-56 justify-between py-2 w-full">
                      <div className="flex justify-between items-start">
                        <div>
                          <h3 className="text-2xl font-medium tracking-tight mb-1">{item.name}</h3>
                          <div className="flex items-center gap-2 text-orange-500 text-[10px] font-black uppercase tracking-widest mt-2">
                            <Tag size={12} />
                            <span>Product Discount 20%</span>
                          </div>
                        </div>
                        <button
                          onClick={() => removeFromCartHandler(item._id)}
                          className="text-zinc-300 hover:text-red-500 transition-all text-[10px] font-black uppercase tracking-widest">
                          Remove
                        </button>
                      </div>

                      <div className="flex flex-wrap items-end justify-between gap-4 mt-auto">
                        <div className="flex flex-col gap-4">
                          <span className="text-2xl font-bold tracking-tight">
                            {item.price} <span className="text-xs text-zinc-400">MAD</span>
                          </span>

                          <div className="relative inline-block w-24">
                            <select
                              className="w-full appearance-none bg-[#F2F2F0] border-none rounded-full py-2.5 px-6 text-center font-bold text-sm cursor-pointer hover:bg-zinc-200 transition-colors"
                              value={item.qty}
                              onChange={(e) => addToCartHandler(item, e.target.value)}>
                              {[...Array(item.countInStock).keys()].map((x) => (
                                <option key={x + 1} value={x + 1}>
                                  {x + 1}
                                </option>
                              ))}
                            </select>
                            <div className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none text-[8px] opacity-30">
                              ▼
                            </div>
                          </div>
                        </div>

                        <div className="text-right">
                          <p className="text-[10px] uppercase font-black text-zinc-300 tracking-[0.2em] mb-1">
                            Subtotal
                          </p>
                          <p className="text-2xl font-bold tracking-tighter">
                            {addDecimals(item.price * item.qty)}{' '}
                            <span className="text-xs">MAD</span>
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* SUMMARY SIDEBAR */}
          <div className="w-full xl:w-[450px]">
            <div className="bg-white p-10 md:p-12 rounded-[3rem] sticky top-40 shadow-sm border border-zinc-100">
              <div className="mb-10">
                <div className="flex justify-between items-center mb-4 text-[10px] font-black uppercase tracking-widest text-zinc-500">
                  <span>Shipping Progress</span>
                  {remainingForFreeShipping === 0 && (
                    <ShieldCheck size={16} className="text-green-600" />
                  )}
                </div>
                <div className="h-1.5 bg-zinc-100 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-zinc-900 transition-all duration-700"
                    style={{ width: `${progressPercent}%` }}
                  />
                </div>
              </div>

              <div className="border-t border-b border-zinc-100 py-6 mb-8 flex justify-between items-center cursor-pointer group">
                <span className="text-[10px] font-black uppercase tracking-widest text-zinc-400 group-hover:text-zinc-900">
                  Order instructions
                </span>
                <Plus size={18} className="text-zinc-300 group-hover:text-zinc-900" />
              </div>

              <div className="mb-10">
                <div className="flex justify-between items-end mb-2">
                  <span className="text-[10px] font-black uppercase tracking-widest text-zinc-400">
                    Total
                  </span>
                  <div className="text-right leading-none">
                    <span className="text-5xl font-bold tracking-tighter">
                      {addDecimals(itemsPrice)}
                    </span>
                    <span className="text-sm font-bold ml-1">MAD</span>
                  </div>
                </div>
              </div>

              <button
                disabled={cartItems.length === 0}
                onClick={checkoutHandler}
                className="w-full bg-[#1A1A1A] text-white py-6 rounded-2xl font-bold uppercase tracking-[0.3em] text-[10px] hover:bg-zinc-800 transition-all active:scale-95 shadow-xl shadow-zinc-200 disabled:bg-zinc-300 disabled:shadow-none">
                Check out
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
