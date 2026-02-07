import React, { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useSelector, useDispatch } from 'react-redux'
import CheckoutSteps from './../components/CheckoutSteps'
import { savePaymentMethod } from './../slices/cartSlice'
import { CreditCard, CheckCircle2 } from 'lucide-react'

function Payment() {
  const [paymentMethod, setPaymentMethod] = useState('PayPal')
  const cart = useSelector((state) => state.cart)
  const { shippingAddress } = cart
  const navigate = useNavigate()
  const dispatch = useDispatch()

  useEffect(() => {
    if (!shippingAddress.address) {
      navigate('/shipping')
    }
  }, [shippingAddress, navigate])

  const submitHandler = (e) => {
    e.preventDefault()
    dispatch(savePaymentMethod(paymentMethod))
    navigate('/placeorder')
  }

  return (
    <div className="min-h-screen bg-[#F8F7F5] text-zinc-900 antialiased font-sans">
      {/* Progress Bar Section */}
      <div className="pt-32 pb-12">
        <CheckoutSteps step1 step2 step3 />
      </div>

      <div className="container mx-auto px-6 flex justify-center items-start pb-24">
        <form
          onSubmit={submitHandler}
          className="w-full max-w-xl bg-white rounded-[3rem] shadow-2xl shadow-zinc-200/50 p-10 md:p-16 border border-white relative overflow-hidden">
          {/* Subtle Decorative Background Element */}
          <div className="absolute top-0 right-0 w-32 h-32 bg-zinc-50 rounded-full -mr-16 -mt-16 opacity-50" />

          {/* Header Section */}
          <header className="mb-12 relative">
            <p className="text-[10px] font-black uppercase tracking-[0.5em] text-zinc-400 mb-4">
              Step 03 / Payment Protocol
            </p>
            <h2 className="text-5xl font-black uppercase tracking-tighter leading-none mb-6">
              Select <br />
              <span className="font-serif italic text-zinc-300 normal-case tracking-tight">
                Method
              </span>
            </h2>
            <div className="h-1.5 w-12 bg-zinc-900" />
          </header>

          {/* Payment Options Area */}
          <div className="space-y-4">
            <div
              className={`group flex items-center justify-between p-8 rounded-3xl border-2 transition-all duration-500 cursor-pointer ${
                paymentMethod === 'PayPal'
                  ? 'border-zinc-900 bg-zinc-900 text-white shadow-xl scale-[1.02]'
                  : 'border-zinc-100 bg-zinc-50 hover:border-zinc-200 text-zinc-900'
              }`}
              onClick={() => setPaymentMethod('PayPal')}>
              <div className="flex items-center gap-6">
                <div
                  className={`p-3 rounded-2xl transition-colors ${
                    paymentMethod === 'PayPal' ? 'bg-white/10' : 'bg-white shadow-sm'
                  }`}>
                  <CreditCard
                    className={paymentMethod === 'PayPal' ? 'text-white' : 'text-zinc-900'}
                    size={24}
                  />
                </div>
                <div>
                  <span className="block text-sm font-black uppercase tracking-widest">
                    PayPal / Digital Wallet
                  </span>
                  <span
                    className={`text-[10px] uppercase tracking-wider font-bold ${
                      paymentMethod === 'PayPal' ? 'text-zinc-400' : 'text-zinc-400'
                    }`}>
                    Secure External Processing
                  </span>
                </div>
              </div>

              {paymentMethod === 'PayPal' && (
                <CheckCircle2 className="text-white animate-in zoom-in duration-300" size={24} />
              )}
            </div>

            {/* Placeholder for future methods */}
          </div>

          {/* Action Button */}
          <button
            type="submit"
            className="w-full mt-12 py-8 bg-zinc-900 text-white text-xs font-black uppercase tracking-[0.5em] rounded-full hover:bg-zinc-800 transition-all duration-300 shadow-xl active:scale-[0.98] flex items-center justify-center gap-4">
            Finalize Manifest
            <span className="text-xl">→</span>
          </button>

          <footer className="mt-10">
            <p className="text-center text-[9px] text-zinc-400 uppercase tracking-[0.2em] leading-relaxed font-bold">
              All transactions are protected by <br />
              <span className="text-zinc-900">256-bit industrial encryption</span>
            </p>
          </footer>
        </form>
      </div>
    </div>
  )
}

export default Payment
