import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useDispatch, useSelector } from 'react-redux'
import { saveShippingAddress } from './../slices/cartSlice'
import CheckoutSteps from './../components/CheckoutSteps'
import { MapPin, Globe, Mail, Navigation } from 'lucide-react'

function Shipping() {
  const dispatch = useDispatch()
  const navigate = useNavigate()
  const cart = useSelector((state) => state.cart)
  const { shippingAddress } = cart

  const [address, setAddress] = useState(shippingAddress?.address || '')
  const [city, setCity] = useState(shippingAddress?.city || '')
  const [postalCode, setPostalCode] = useState(shippingAddress?.postalCode || '')
  const [country, setCountry] = useState(shippingAddress?.country || '')

  const submitHandler = (e) => {
    e.preventDefault()
    dispatch(saveShippingAddress({ address, city, postalCode, country }))
    navigate('/payment')
  }

  return (
    <div className="min-h-screen bg-[#F9F9F7] text-black antialiased pt-32 pb-20">
      <div className="max-w-[1200px] mx-auto px-6">
        {/* Progress Navigation */}
        <div className="mb-20">
          <CheckoutSteps step1 step2 />
        </div>

        <div className="flex justify-center">
          <form onSubmit={submitHandler} className="w-full max-w-xl space-y-10">
            {/* Header Section */}
            <div className="border-l-[6px] border-black pl-8 mb-16">
              <span className="text-black text-[11px] uppercase tracking-[0.5em] font-black block mb-2">
                Phase 02
              </span>
              <h1 className="text-6xl md:text-7xl font-serif italic tracking-tighter leading-none text-black">
                Shipping <span className="not-italic font-sans font-black uppercase">Archive</span>
              </h1>
              <p className="text-black text-[12px] font-bold uppercase tracking-widest mt-4">
                Enter destination coordinates for asset dispatch.
              </p>
            </div>

            <div className="space-y-10">
              {/* Address Field */}
              <div className="group">
                <label className="text-[11px] uppercase tracking-[0.3em] font-black text-black mb-3 block">
                  Street Address
                </label>
                <div className="relative border-b-2 border-black/20 group-focus-within:border-black transition-all duration-300">
                  <MapPin
                    className="absolute left-0 top-1/2 -translate-y-1/2 text-black group-focus-within:text-black transition-colors"
                    size={20}
                  />
                  <input
                    type="text"
                    value={address}
                    onChange={(e) => setAddress(e.target.value)}
                    placeholder="123 Gallery Way"
                    className="w-full py-5 pl-10 bg-transparent focus:outline-none text-xl font-bold placeholder:text-black/30 text-black"
                    required
                  />
                </div>
              </div>

              {/* City Field */}
              <div className="group">
                <label className="text-[11px] uppercase tracking-[0.3em] font-black text-black mb-3 block">
                  City
                </label>
                <div className="relative border-b-2 border-black/20 group-focus-within:border-black transition-all duration-300">
                  <Navigation
                    className="absolute left-0 top-1/2 -translate-y-1/2 text-black group-focus-within:text-black transition-colors"
                    size={20}
                  />
                  <input
                    type="text"
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                    placeholder="Metropolis"
                    className="w-full py-5 pl-10 bg-transparent focus:outline-none text-xl font-bold placeholder:text-black/30 text-black"
                    required
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-12">
                {/* Postal Code Field */}
                <div className="group">
                  <label className="text-[11px] uppercase tracking-[0.3em] font-black text-black mb-3 block">
                    Postal Code
                  </label>
                  <div className="relative border-b-2 border-black/20 group-focus-within:border-black transition-all duration-300">
                    <Mail
                      className="absolute left-0 top-1/2 -translate-y-1/2 text-black group-focus-within:text-black transition-colors"
                      size={20}
                    />
                    <input
                      type="text"
                      value={postalCode}
                      onChange={(e) => setPostalCode(e.target.value)}
                      placeholder="00000"
                      className="w-full py-5 pl-10 bg-transparent focus:outline-none text-xl font-bold placeholder:text-black/30 text-black"
                      required
                    />
                  </div>
                </div>

                {/* Country Field */}
                <div className="group">
                  <label className="text-[11px] uppercase tracking-[0.3em] font-black text-black mb-3 block">
                    Country
                  </label>
                  <div className="relative border-b-2 border-black/20 group-focus-within:border-black transition-all duration-300">
                    <Globe
                      className="absolute left-0 top-1/2 -translate-y-1/2 text-black group-focus-within:text-black transition-colors"
                      size={20}
                    />
                    <input
                      type="text"
                      value={country}
                      onChange={(e) => setCountry(e.target.value)}
                      placeholder="United States"
                      className="w-full py-5 pl-10 bg-transparent focus:outline-none text-xl font-bold placeholder:text-black/30 text-black"
                      required
                    />
                  </div>
                </div>
              </div>
            </div>

            {/* Submit Button */}
            <div className="pt-12">
              <button
                type="submit"
                className="w-full py-6 bg-black text-white text-[12px] font-black uppercase tracking-[0.5em] rounded-full hover:bg-zinc-800 hover:scale-[1.01] transition-all shadow-2xl active:scale-[0.98]">
                Proceed to Payment
              </button>
              <p className="text-center text-black text-[10px] font-bold uppercase tracking-widest mt-8">
                // Encrypted Transaction Protocol Active
              </p>
            </div>
          </form>
        </div>
      </div>
    </div>
  )
}

export default Shipping
