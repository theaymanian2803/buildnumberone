import React, { useEffect, useMemo } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { Link, useNavigate } from 'react-router-dom'
import { useCreateOrderMutation } from './../slices/orderApiSlice'
import { clearCart } from './../slices/cartSlice'
import CheckoutSteps from './../components/CheckoutSteps'
import { ShoppingBag, ArrowLeft, MapPin, CreditCard, ChevronRight } from 'lucide-react'

function Orders() {
  const dispatch = useDispatch()
  const navigate = useNavigate()
  const cart = useSelector((state) => state.cart)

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

  useEffect(() => {
    if (cart.cartItems.length > 0) {
      if (!cart.shippingAddress.address) {
        navigate('/shipping')
      } else if (!cart.paymentMethod) {
        navigate('/payment')
      }
    }
  }, [cart.shippingAddress, cart.paymentMethod, cart.cartItems, navigate])

  const [createOrder, { isLoading, error }] = useCreateOrderMutation()

  const placeOrderHandler = async () => {
    try {
      const res = await createOrder({
        orderItems: cart.cartItems,
        shippingAddress: cart.shippingAddress,
        paymentMethod: cart.paymentMethod,
        itemsPrice: cart.itemsPrice,
        shippingPrice: cart.shippingPrice,
        taxPrice: cart.taxPrice,
        totalPrice: cart.totalPrice,
      }).unwrap()
      dispatch(clearCart())
      navigate(`/order/${res._id}`)
    } catch (error) {
      console.log(error)
    }
  }

  // EMPTY STATE UI
  if (cart.cartItems.length === 0) {
    return (
      <div className="min-h-screen bg-[#F8F7F5] text-zinc-900 flex flex-col items-center justify-center p-6 antialiased">
        <div className="mb-8 p-10 rounded-[3rem] bg-white shadow-xl shadow-zinc-200/50 border border-white">
          <ShoppingBag className="w-16 h-16 text-zinc-300" />
        </div>
        <h1 className="text-5xl font-black uppercase tracking-tighter mb-4">
          Manifest{' '}
          <span className="text-zinc-300 italic font-serif normal-case tracking-tight">Empty</span>
        </h1>
        <p className="text-zinc-400 text-[10px] uppercase tracking-[0.4em] font-bold mb-10 text-center leading-relaxed">
          No items have been assigned <br /> to your current collection.
        </p>
        <button
          onClick={() => navigate('/')}
          className="flex items-center gap-4 px-12 py-5 bg-zinc-900 text-white text-[10px] font-black uppercase tracking-[0.3em] rounded-full hover:bg-zinc-800 transition-all duration-300 shadow-xl active:scale-95">
          <ArrowLeft className="w-4 h-4" />
          Return to Store
        </button>
      </div>
    )
  }

  const labelStyle = 'text-[10px] font-black uppercase tracking-[0.4em] text-zinc-400 mb-6 block'

  return (
    <div className="min-h-screen bg-[#F8F7F5] text-zinc-900 antialiased pb-32">
      {/* Progress Bar Container */}
      <div className="pt-32 pb-12">
        <CheckoutSteps step1 step2 step3 step4 />
      </div>

      <div className="container mx-auto px-6 max-w-[1400px]">
        <header className="mb-16">
          <h1 className="text-5xl md:text-7xl font-black uppercase tracking-tighter leading-none">
            Review <br />
            <span className="font-serif italic text-zinc-300 normal-case tracking-tight">
              Summary
            </span>
          </h1>
          <div className="h-2 w-16 bg-zinc-900 mt-8"></div>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16">
          {/* LEFT COLUMN: Logistics */}
          <div className="lg:col-span-8 space-y-20">
            {/* Logistics Grid */}
            <div className="grid md:grid-cols-2 gap-12">
              {/* Shipping Info */}
              <section className="bg-white p-10 rounded-[2.5rem] shadow-sm border border-white/50 relative overflow-hidden">
                <MapPin className="absolute -right-4 -top-4 w-24 h-24 text-zinc-50 opacity-50" />
                <span className={labelStyle}>Logistics Destination</span>
                <div className="relative z-10">
                  <p className="text-xl font-black uppercase tracking-tight text-zinc-900">
                    {cart.shippingAddress.address}
                  </p>
                  <p className="text-xs mt-2 uppercase tracking-[0.2em] font-bold text-zinc-400">
                    {cart.shippingAddress.city}, {cart.shippingAddress.postalCode} •{' '}
                    {cart.shippingAddress.country}
                  </p>
                </div>
              </section>

              {/* Payment Info */}
              <section className="bg-white p-10 rounded-[2.5rem] shadow-sm border border-white/50 relative overflow-hidden">
                <CreditCard className="absolute -right-4 -top-4 w-24 h-24 text-zinc-50 opacity-50" />
                <span className={labelStyle}>Payment Protocol</span>
                <div className="relative z-10">
                  <p className="text-xl font-black uppercase tracking-tight text-zinc-900">
                    {cart.paymentMethod}
                  </p>
                  <p className="text-xs mt-2 uppercase tracking-[0.2em] font-bold text-zinc-400">
                    Verified Secure Encrypted
                  </p>
                </div>
              </section>
            </div>

            {/* Order Items */}
            <section>
              <div className="flex justify-between items-end mb-8 px-2">
                <span className={labelStyle + ' mb-0'}>
                  Manifest Collection ({cart.cartItems.length})
                </span>
                <Link
                  to="/cart"
                  className="text-[10px] font-black uppercase tracking-widest text-zinc-400 hover:text-zinc-900 transition-colors">
                  Edit Cart
                </Link>
              </div>

              <div className="space-y-4">
                {cart.cartItems.map((item) => (
                  <div
                    key={item._id}
                    className="flex items-center gap-8 bg-white p-6 rounded-[2rem] border border-zinc-100/50 hover:shadow-xl hover:shadow-zinc-200/40 transition-all duration-500 group">
                    <div className="h-28 w-28 rounded-2xl overflow-hidden bg-zinc-100 flex-shrink-0">
                      {/* FIX: Use getImageUrl helper here */}
                      <img
                        src={getImageUrl(item.images[0])}
                        alt={item.name}
                        className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                      />
                    </div>

                    <div className="flex-1">
                      <Link
                        to={`/product/${item._id}`}
                        className="inline-block group-hover:translate-x-1 transition-transform">
                        <h2 className="text-lg font-black uppercase tracking-tighter text-zinc-900 group-hover:text-zinc-600 transition-colors leading-tight">
                          {item.name}
                        </h2>
                      </Link>
                      <div className="flex items-center gap-4 mt-3">
                        <span className="text-[10px] font-black uppercase tracking-[0.2em] px-3 py-1 bg-zinc-50 rounded-full border border-zinc-100">
                          Qty: {item.qty}
                        </span>
                        <span className="text-[10px] font-bold text-zinc-400 uppercase tracking-widest">
                          {item.price} MAD Unit Price
                        </span>
                      </div>
                    </div>

                    <div className="text-right pr-4">
                      <p className="text-xl font-black tracking-tighter text-zinc-900">
                        {Number(item.qty * item.price).toLocaleString()}{' '}
                        <span className="text-[10px]">MAD</span>
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </section>
          </div>

          {/* RIGHT COLUMN: Financial Summary */}
          <div className="lg:col-span-4">
            <div className="sticky top-32 bg-white rounded-[3rem] p-10 shadow-2xl shadow-zinc-200/60 border border-white">
              <h2 className="text-sm font-black uppercase tracking-[0.4em] mb-10 text-zinc-900">
                Financial Audit
              </h2>

              <div className="space-y-6">
                <div className="flex justify-between items-center pb-4 border-b border-zinc-50">
                  <span className="text-[10px] uppercase tracking-widest font-bold text-zinc-400">
                    Subtotal
                  </span>
                  <span className="text-sm font-bold text-zinc-900">
                    {cart.itemsPrice} <span className="text-[10px]">MAD</span>
                  </span>
                </div>
                <div className="flex justify-between items-center pb-4 border-b border-zinc-50">
                  <span className="text-[10px] uppercase tracking-widest font-bold text-zinc-400">
                    Logistics
                  </span>
                  <span className="text-sm font-bold text-zinc-900">
                    {cart.shippingPrice} <span className="text-[10px]">MAD</span>
                  </span>
                </div>
                <div className="flex justify-between items-center pb-4 border-b border-zinc-50">
                  <span className="text-[10px] uppercase tracking-widest font-bold text-zinc-400">
                    Regulatory Tax
                  </span>
                  <span className="text-sm font-bold text-zinc-900">
                    {cart.taxPrice} <span className="text-[10px]">MAD</span>
                  </span>
                </div>

                <div className="pt-8 mt-4 flex justify-between items-end">
                  <div>
                    <span className="text-[9px] font-black uppercase tracking-[0.4em] text-zinc-300 block mb-1">
                      Total Valuation
                    </span>
                    <span className="text-4xl font-black text-zinc-900 tracking-tighter leading-none">
                      {cart.totalPrice} <span className="text-xs">MAD</span>
                    </span>
                  </div>
                </div>
              </div>

              <button
                type="button"
                disabled={cart.cartItems.length === 0 || isLoading}
                onClick={placeOrderHandler}
                className="w-full bg-zinc-900 text-white py-8 mt-12 text-[11px] font-black uppercase tracking-[0.5em] rounded-full hover:bg-zinc-800 transition-all duration-500 disabled:bg-zinc-100 disabled:text-zinc-300 shadow-xl shadow-zinc-200 active:scale-95 flex items-center justify-center gap-3 group">
                {isLoading ? (
                  'Processing...'
                ) : (
                  <>
                    Confirm Order
                    <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </>
                )}
              </button>

              {error && (
                <div className="mt-6 p-4 bg-red-50 border border-red-100 text-red-500 text-[9px] uppercase tracking-[0.2em] text-center font-black rounded-2xl">
                  {error?.data?.message || 'Transaction Error Occurred'}
                </div>
              )}

              <p className="mt-8 text-center text-[9px] text-zinc-400 uppercase tracking-widest font-bold">
                By confirming, you authorize the <br /> creation of this unique order manifest.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Orders
