import React, { useState } from 'react'
import { useSelector, useDispatch } from 'react-redux'
import { Link, useNavigate } from 'react-router-dom'
import { useProfileMutation } from './../slices/userApiSlice'
import { setInforForUser } from './../slices/authSlice'
import { useGetMyOrdersQuery } from './../slices/orderApiSlice'
import { toast } from 'react-toastify'
import {
  ArrowRight,
  User,
  Package,
  CheckCircle2,
  XCircle,
  Settings2,
  Eye,
  EyeOff,
} from 'lucide-react'

function Profile() {
  const { userInfo } = useSelector((state) => state.auth)

  const [name, setName] = useState(userInfo?.name || '')
  const [email, setEmail] = useState(userInfo?.email || '')
  const [password, setPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')

  // New state for toggling the visibility of the profile section
  const [showUpdate, setShowUpdate] = useState(true)

  const dispatch = useDispatch()
  const navigate = useNavigate()

  const [updateProfile, { isLoading }] = useProfileMutation()
  const { data: orders, isLoading: ordersIsLoading, error: ordersError } = useGetMyOrdersQuery()

  const updateProfileHandler = async (e) => {
    e.preventDefault()
    if (password !== confirmPassword) {
      toast.error('Passwords do not match')
    } else {
      try {
        const res = await updateProfile({
          _id: userInfo._id,
          name,
          email,
          password,
        }).unwrap()
        dispatch(setInforForUser(res))
        toast.success('Profile updated successfully')
      } catch (err) {
        toast.error(err?.data?.message || 'Something went wrong')
      }
    }
  }

  return (
    <div className="min-h-screen bg-[#F9F9F7] pt-44 pb-32 px-6 md:px-12 selection:bg-zinc-200">
      {/* Editorial Header Section */}
      <div className="max-w-[1700px] mx-auto mb-12 border-l-[10px] border-zinc-900 pl-8 flex flex-col md:flex-row md:items-end justify-between gap-8">
        <div>
          <h1 className="text-6xl md:text-5xl font-serif italic tracking-tighter text-zinc-900 leading-[0.8]">
            The{' '}
            <span className="not-italic font-sans font-black uppercase tracking-tighter">
              Profile
            </span>
          </h1>
        </div>

        {/* Toggle Button: Hide/Show Update Section */}
        <button
          onClick={() => setShowUpdate(!showUpdate)}
          className="flex items-center gap-3 px-8 py-4 bg-white border border-zinc-200 rounded-full text-[10px] font-black uppercase tracking-[0.3em] text-zinc-900 hover:bg-zinc-900 hover:text-white transition-all duration-500 shadow-sm active:scale-95">
          {showUpdate ? <EyeOff size={14} /> : <Settings2 size={14} />}
          {showUpdate ? 'Hide Settings' : 'Edit Credentials'}
        </button>
      </div>

      <div className="max-w-[1700px] mx-auto flex flex-col xl:flex-row gap-12">
        {/* LEFT SIDE: UPDATE PROFILE MODULE (Conditional Rendering) */}
        {showUpdate && (
          <aside className="w-full xl:w-[450px] shrink-0 h-fit p-10 md:p-14 bg-white rounded-[3rem] border border-zinc-200 shadow-2xl relative animate-in fade-in slide-in-from-left-4 duration-700">
            <div className="flex items-center gap-4 mb-12">
              <div className="p-3 bg-zinc-900 rounded-full text-white">
                <User size={20} />
              </div>
              <span className="text-xs font-black uppercase tracking-[0.3em] text-zinc-900">
                Identity Protocol
              </span>
            </div>

            <form onSubmit={updateProfileHandler} className="space-y-10">
              <div className="space-y-2">
                <label className="block text-[10px] font-black uppercase tracking-[0.4em] text-zinc-400 ml-1">
                  Full Name
                </label>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full bg-transparent border-b-2 border-zinc-100 py-3 text-lg font-bold text-zinc-900 outline-none focus:border-zinc-900 transition-all placeholder:text-zinc-200"
                />
              </div>

              <div className="space-y-2">
                <label className="block text-[10px] font-black uppercase tracking-[0.4em] text-zinc-400 ml-1">
                  Email Address
                </label>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full bg-transparent border-b-2 border-zinc-100 py-3 text-lg font-bold text-zinc-900 outline-none focus:border-zinc-900 transition-all placeholder:text-zinc-200"
                />
              </div>

              <div className="space-y-2">
                <label className="block text-[10px] font-black uppercase tracking-[0.4em] text-zinc-400 ml-1">
                  New Password
                </label>
                <input
                  type="password"
                  value={password}
                  placeholder="••••••••"
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full bg-transparent border-b-2 border-zinc-100 py-3 text-lg font-bold text-zinc-900 outline-none focus:border-zinc-900 transition-all placeholder:text-zinc-200"
                />
              </div>

              <div className="space-y-2">
                <label className="block text-[10px] font-black uppercase tracking-[0.4em] text-zinc-400 ml-1">
                  Confirm Entry
                </label>
                <input
                  type="password"
                  value={confirmPassword}
                  placeholder="••••••••"
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  className="w-full bg-transparent border-b-2 border-zinc-100 py-3 text-lg font-bold text-zinc-900 outline-none focus:border-zinc-900 transition-all placeholder:text-zinc-200"
                />
              </div>

              <button
                type="submit"
                disabled={isLoading}
                className="w-full py-6 mt-6 bg-zinc-900 text-white text-[10px] font-black uppercase tracking-[0.4em] rounded-full hover:bg-zinc-700 transition-all shadow-xl active:scale-95 disabled:opacity-50">
                {isLoading ? 'Processing...' : 'Sync Credentials'}
              </button>
            </form>
          </aside>
        )}

        {/* RIGHT SIDE: ORDER HISTORY MANIFEST */}
        <main className={`flex-1 transition-all duration-700 ${!showUpdate ? 'w-full' : ''}`}>
          <div className="flex items-center justify-between mb-16">
            <div className="flex items-center gap-6">
              <div className="p-3 bg-white border border-zinc-200 rounded-full text-zinc-900">
                <Package size={20} />
              </div>
              <h2 className="font-serif italic text-4xl md:text-6xl text-zinc-900 tracking-tighter">
                order <span className="not-italic font-sans font-black uppercase">History</span>
              </h2>
            </div>
            <span className="text-[10px] font-black uppercase tracking-[0.5em] text-zinc-300">
              {orders?.length || 0} Entries
            </span>
          </div>

          {ordersIsLoading ? (
            <div className="py-32 text-center text-zinc-400 font-serif italic text-2xl animate-pulse">
              Accessing order vault...
            </div>
          ) : ordersError ? (
            <div className="bg-red-50 border border-red-100 p-10 rounded-[2rem] text-center">
              <p className="text-red-500 uppercase tracking-widest text-xs font-black">
                Archive Access Denied
              </p>
              <p className="text-red-400 text-xs mt-2 font-mono">{ordersError?.data?.message}</p>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b-2 border-zinc-900 text-zinc-400 text-[10px] font-black uppercase tracking-[0.4em]">
                    <th className="py-6 px-4">Manifest ID</th>
                    <th className="py-6 px-4">Date</th>
                    <th className="py-6 px-4">Value</th>
                    <th className="py-6 px-4">Paid</th>
                    <th className="py-6 px-4">Delivered</th>
                    <th className="py-6 px-4 text-right">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-zinc-100">
                  {orders &&
                    orders.map((order) => (
                      <tr key={order._id} className="group hover:bg-white/40 transition-colors">
                        <td className="py-8 px-4 font-mono text-[10px] text-zinc-400">
                          #{order._id.slice(-8).toUpperCase()}
                        </td>
                        <td className="py-8 px-4 text-xs font-bold text-zinc-900 uppercase">
                          {order.createdAt ? order.createdAt.substring(0, 10) : 'N/A'}
                        </td>
                        <td className="py-8 px-4 font-serif italic text-xl text-zinc-900">
                          MAD {order.totalPrice ? order.totalPrice.toFixed(2) : '0.00'}
                        </td>
                        <td className="py-8 px-4">
                          {order.isPaid ? (
                            <div className="flex items-center gap-2 text-green-600 text-[10px] font-black uppercase tracking-widest">
                              <CheckCircle2 size={14} /> {order.paidAt?.substring(0, 10)}
                            </div>
                          ) : (
                            <div className="flex items-center gap-2 text-zinc-300 text-[10px] font-black uppercase tracking-widest">
                              <XCircle size={14} /> Pending
                            </div>
                          )}
                        </td>
                        <td className="py-8 px-4">
                          {order.isDelivered ? (
                            <div className="flex items-center gap-2 text-green-600 text-[10px] font-black uppercase tracking-widest">
                              <CheckCircle2 size={14} /> Shipped
                            </div>
                          ) : (
                            <div className="flex items-center gap-2 text-zinc-300 text-[10px] font-black uppercase tracking-widest">
                              <XCircle size={14} /> Processing
                            </div>
                          )}
                        </td>
                        <td className="py-8 px-4 text-right">
                          <Link
                            to={`/order/${order._id}`}
                            className="inline-flex items-center gap-2 text-[10px] font-black uppercase tracking-[0.3em] text-zinc-900 hover:text-zinc-400 transition-colors border-b border-zinc-900">
                            View <ArrowRight size={12} />
                          </Link>
                        </td>
                      </tr>
                    ))}

                  {(!orders || orders.length === 0) && (
                    <tr>
                      <td colSpan="6" className="py-32 text-center">
                        <p className="font-serif italic text-2xl text-zinc-300">
                          No records found in archive.
                        </p>
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          )}
        </main>
      </div>
    </div>
  )
}

export default Profile
