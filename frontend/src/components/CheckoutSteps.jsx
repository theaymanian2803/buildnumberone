import React from 'react'
import { Link } from 'react-router-dom'

function CheckoutSteps({ step1, step2, step3, step4 }) {
  // Base classes: Increased font size, solid black text, and bold tracking
  const baseClasses =
    'px-6 py-4 transition-all duration-300 text-sm sm:text-base font-black uppercase tracking-[0.2em] border-b-2'

  // Active: Black text, black border, and a light ceramic background highlight
  const activeClasses = 'border-black text-black bg-zinc-100 hover:bg-zinc-200'

  // Disabled: Muted text with a very faint border
  const disabledClasses = 'border-zinc-100 text-zinc-300 cursor-not-allowed'

  return (
    <div className="w-full flex justify-center items-center py-10 bg-[#F8F7F5]">
      <div className="flex justify-center items-center gap-2 sm:gap-4 flex-wrap">
        {/* Step 1: Sign In */}
        <div className="flex items-center">
          {step1 ? (
            <Link to="/login">
              <button className={`${baseClasses} ${activeClasses}`}>01 Sign In</button>
            </Link>
          ) : (
            <button className={`${baseClasses} ${disabledClasses}`} disabled>
              01 Sign In
            </button>
          )}
        </div>

        {/* Step 2: Shipping */}
        <div className="flex items-center">
          {step2 ? (
            <Link to="/shipping">
              <button className={`${baseClasses} ${activeClasses}`}>02 Shipping</button>
            </Link>
          ) : (
            <button className={`${baseClasses} ${disabledClasses}`} disabled>
              02 Shipping
            </button>
          )}
        </div>

        {/* Step 3: Payment */}
        <div className="flex items-center">
          {step3 ? (
            <Link to="/payment">
              <button className={`${baseClasses} ${activeClasses}`}>03 Payment</button>
            </Link>
          ) : (
            <button className={`${baseClasses} ${disabledClasses}`} disabled>
              03 Payment
            </button>
          )}
        </div>

        {/* Step 4: Place Order */}
        <div className="flex items-center">
          {step4 ? (
            <Link to="/placeorder">
              <button className={`${baseClasses} ${activeClasses}`}>04 Order</button>
            </Link>
          ) : (
            <button className={`${baseClasses} ${disabledClasses}`} disabled>
              04 Order
            </button>
          )}
        </div>
      </div>
    </div>
  )
}

export default CheckoutSteps
