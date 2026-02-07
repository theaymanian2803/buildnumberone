import React, { useEffect } from 'react'
import { Link, useParams } from 'react-router-dom'
import { useSelector } from 'react-redux'
import { PayPalButtons, usePayPalScriptReducer } from '@paypal/react-paypal-js'
import { toast } from 'react-toastify'
import {
  useGetOrderDetailsQuery,
  usePayOrderMutation,
  useGetPayPalClientIdQuery,
  useDeliverOrderMutation,
} from './../slices/orderApiSlice'
import { ArrowLeft, CheckCircle2, Clock, Package, CreditCard, ShieldCheck } from 'lucide-react'

const StatusIndicator = ({ condition, trueText, falseText, date }) => (
  <div
    className={`flex items-center gap-3 px-5 py-3 rounded-full border transition-all ${
      condition
        ? 'bg-emerald-50 border-emerald-100 text-emerald-700'
        : 'bg-zinc-100 border-zinc-200 text-zinc-500'
    }`}>
    {condition ? <CheckCircle2 size={14} /> : <Clock size={14} />}
    <span className="text-[11px] font-bold uppercase tracking-widest leading-none">
      {condition ? `${trueText} — ${date?.substring(0, 10)}` : falseText}
    </span>
  </div>
)

function DetailsOrder() {
  const { id: orderId } = useParams()
  const { userInfo } = useSelector((state) => state.auth)
  const { data: order, refetch, isLoading, error } = useGetOrderDetailsQuery(orderId)
  const [deliverOrder, { isLoading: deliveryIsLoading }] = useDeliverOrderMutation()
  const [payOrder, { isLoading: paymentIsLoading }] = usePayOrderMutation()
  const {
    data: paypal,
    isLoading: paypalIsLoading,
    error: paypalError,
  } = useGetPayPalClientIdQuery()
  const [{ isPending }, paypalDispatch] = usePayPalScriptReducer()

  useEffect(() => {
    if (!paypalError && !paypalIsLoading && paypal?.clientId && order && !order.isPaid) {
      const loadPayPalScript = async () => {
        paypalDispatch({
          type: 'resetOptions',
          value: { 'client-id': paypal.clientId, currency: 'USD' },
        })
        paypalDispatch({ type: 'setLoadingStatus', value: 'pending' })
      }
      loadPayPalScript()
    }
  }, [order, paypal, paypalError, paypalIsLoading, paypalDispatch])

  const onApprove = (data, actions) => {
    return actions.order.capture().then(async (details) => {
      try {
        await payOrder({ orderId, details })
        refetch()
        toast.success('PAYMENT VERIFIED')
      } catch (err) {
        toast.error(err?.data?.message || err.error)
      }
    })
  }

  const deliveryHandler = async () => {
    try {
      await deliverOrder(orderId)
      refetch()
      toast.success('ASSET DISPATCHED')
    } catch (error) {
      toast.error(error?.data?.message || 'Update failed')
    }
  }

  if (isLoading)
    return (
      <div className="min-h-screen bg-[#F9F9F7] flex items-center justify-center font-serif italic text-zinc-400 text-2xl animate-pulse">
        Accessing Archive...
      </div>
    )

  if (error)
    return (
      <div className="min-h-screen bg-[#F9F9F7] flex items-center justify-center p-10">
        <div className="text-center">
          <p className="text-zinc-900 font-serif italic text-2xl">Record not found.</p>
          <Link
            to="/"
            className="text-[10px] font-bold uppercase tracking-widest mt-4 block underline">
            Return to Store
          </Link>
        </div>
      </div>
    )

  return (
    <div className="bg-[#F9F9F7] min-h-screen text-zinc-900 pb-32 pt-32">
      <div className="max-w-[1600px] mx-auto px-6 md:px-12">
        {/* HEADER SECTION */}
        <div className="mb-16">
          {/* FIXED LINK LOGIC */}
          <Link
            to={userInfo?.isAdmin ? '/admin/orderlistadmin' : '/profile'}
            className="group inline-flex items-center gap-2 text-zinc-400 hover:text-zinc-900 text-[12px] font-bold uppercase tracking-[0.3em] transition-all mb-10">
            <ArrowLeft size={16} className="group-hover:-translate-x-1 transition-transform" /> Back
            to Records
          </Link>

          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 border-l-[6px] border-zinc-900 pl-8">
            <div>
              <span className="text-zinc-400 text-[10px] uppercase tracking-[0.5em] font-black block mb-2">
                Protocol Detail
              </span>
              <h1 className="text-6xl md:text-8xl font-serif italic tracking-tighter text-zinc-900 leading-[0.9]">
                The{' '}
                <span className="not-italic font-sans font-black uppercase tracking-tighter">
                  Order
                </span>
              </h1>
              <p className="font-mono text-zinc-400 text-[11px] mt-6 tracking-widest uppercase">
                REF_ID: {order?._id}
              </p>
            </div>

            <div className="flex flex-wrap gap-3">
              <StatusIndicator
                condition={order?.isPaid}
                trueText="Funds Secured"
                falseText="Payment Pending"
                date={order?.paidAt}
              />
              <StatusIndicator
                condition={order?.isDelivered}
                trueText="Dispatched"
                falseText="In Laboratory"
                date={order?.deliveredAt}
              />
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 xl:grid-cols-12 gap-12">
          {/* LEFT: INFORMATION MODULES */}
          <div className="xl:col-span-8 space-y-12">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="bg-white p-10 rounded-[2.5rem] border border-zinc-200 shadow-sm">
                <div className="flex items-center gap-3 mb-6 text-zinc-400">
                  <Package size={18} />
                  <h3 className="text-[10px] font-bold uppercase tracking-[0.3em]">
                    Logistics Destination
                  </h3>
                </div>
                <p className="text-3xl font-serif italic text-zinc-900 mb-3">{order?.user?.name}</p>
                <div className="text-zinc-500 text-[13px] leading-relaxed uppercase font-bold tracking-tight">
                  {order?.shippingAddress?.address} <br />
                  {order?.shippingAddress?.city}, {order?.shippingAddress?.postalCode} <br />
                  {order?.shippingAddress?.country}
                </div>
              </div>

              <div className="bg-white p-10 rounded-[2.5rem] border border-zinc-200 shadow-sm">
                <div className="flex items-center gap-3 mb-6 text-zinc-400">
                  <CreditCard size={18} />
                  <h3 className="text-[10px] font-bold uppercase tracking-[0.3em]">
                    Billing Method
                  </h3>
                </div>
                <p className="text-3xl font-serif italic text-zinc-900 mb-3">
                  {order?.paymentMethod}
                </p>
                <p
                  className={`text-[11px] font-black uppercase tracking-widest ${
                    order?.isPaid ? 'text-emerald-600' : 'text-zinc-400'
                  }`}>
                  {order?.isPaid ? '// Verified' : '// Pending Authorization'}
                </p>
              </div>
            </div>

            {/* ITEM MANIFEST */}
            <div className="pt-8">
              <h2 className="text-[10px] font-bold uppercase tracking-[0.4em] text-zinc-300 border-b border-zinc-200 pb-6 mb-2">
                Order Components
              </h2>
              <div className="divide-y divide-zinc-100">
                {order?.orderItems.map((item, index) => (
                  <div
                    key={index}
                    className="py-8 flex flex-col md:flex-row md:items-center gap-8 group">
                    <div className="w-24 h-24 bg-white rounded-2xl overflow-hidden border border-zinc-200 shrink-0">
                      <img
                        src={item.image}
                        alt={item.name}
                        className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-500"
                      />
                    </div>
                    <div className="flex-1">
                      <Link
                        to={`/product/${item.product}`}
                        className="text-xl font-black uppercase tracking-tight text-zinc-900 hover:text-zinc-500 transition-colors">
                        {item.name}
                      </Link>
                      <p className="text-zinc-400 text-[11px] font-bold uppercase tracking-widest mt-1">
                        QTY: {item.qty} units
                      </p>
                    </div>
                    <div className="text-right">
                      <p className="text-2xl font-serif italic text-black">
                        ${(item.qty * item.price).toFixed(2)}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* RIGHT: COST SUMMARY (Optimized Styling) */}
          <div className="xl:col-span-4">
            <div className="bg-zinc-900 text-white p-10 rounded-[2.5rem] shadow-2xl sticky top-10">
              <h2 className="text-[11px] font-bold uppercase tracking-[0.4em] text-zinc-500 mb-10 border-b border-zinc-800 pb-6">
                Financial Summary
              </h2>

              <div className="space-y-5 mb-10">
                <div className="flex justify-between text-[13px] font-bold uppercase tracking-widest text-zinc-300">
                  <span>Subtotal</span>
                  <span className="text-white">${order?.itemsPrice.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-[13px] font-bold uppercase tracking-widest text-zinc-300">
                  <span>Logistics</span>
                  <span className="text-white">${order?.shippingPrice.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-[13px] font-bold uppercase tracking-widest text-zinc-300">
                  <span>Taxation</span>
                  <span className="text-white">${order?.taxPrice.toFixed(2)}</span>
                </div>
                <div className="pt-8 border-t border-zinc-800 flex flex-col gap-2">
                  <span className="text-[10px] font-bold uppercase tracking-[0.3em] text-zinc-500">
                    Total Value
                  </span>
                  <span className="text-5xl font-serif italic text-white leading-none">
                    ${order?.totalPrice.toFixed(2)}
                  </span>
                </div>
              </div>

              {!order?.isPaid && (
                <div className="relative z-10">
                  <PayPalButtons
                    createOrder={(data, actions) =>
                      actions.order.create({
                        purchase_units: [{ amount: { value: order.totalPrice } }],
                      })
                    }
                    onApprove={onApprove}
                    style={{ layout: 'vertical', color: 'white', shape: 'pill', label: 'pay' }}
                  />
                </div>
              )}

              {userInfo?.isAdmin && order?.isPaid && !order?.isDelivered && (
                <button
                  onClick={deliveryHandler}
                  disabled={deliveryIsLoading}
                  className="w-full py-5 bg-white text-zinc-900 text-[11px] font-black uppercase tracking-[0.3em] rounded-full hover:bg-zinc-100 transition-all flex items-center justify-center gap-3">
                  <ShieldCheck size={16} /> {deliveryIsLoading ? 'Processing...' : 'Dispatch Asset'}
                </button>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default DetailsOrder
