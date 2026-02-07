import React from 'react'
import { Link } from 'react-router-dom'
import { useGetOrdersQuery } from '.././../slices/orderApiSlice'
import {
  ArrowRight,
  Package,
  CheckCircle2,
  XCircle,
  ShieldCheck,
  Search,
  Filter,
  Download,
  Calendar,
  User,
  CreditCard,
} from 'lucide-react'

function OrderListAdmin() {
  const { data: orders, isLoading, error } = useGetOrdersQuery()

  if (isLoading)
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center pt-20">
        <div className="flex flex-col items-center gap-3 text-gray-500">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-indigo-600"></div>
          <span className="text-sm font-medium animate-pulse">Loading Order Manifest...</span>
        </div>
      </div>
    )

  if (error)
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center pt-20">
        <div className="bg-white p-8 rounded-xl shadow-sm border border-red-100 max-w-md text-center">
          <div className="w-12 h-12 bg-red-50 rounded-full flex items-center justify-center mx-auto mb-4">
            <XCircle className="text-red-500" size={24} />
          </div>
          <h3 className="text-gray-900 font-bold mb-2">System Error</h3>
          <p className="text-red-500 text-sm font-mono bg-red-50 p-2 rounded">
            {error?.data?.message || error.message}
          </p>
        </div>
      </div>
    )

  return (
    <div className="min-h-screen bg-gray-50 font-sans text-gray-900">
      {/* Main Container with Top Margin for Navbar */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-28 pb-16">
        {/* Header & Controls */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-8">
          <div>
            <h1 className="text-2xl font-bold tracking-tight text-gray-900">Orders</h1>
            <p className="text-sm text-gray-500 mt-1">
              View and manage customer orders and shipment statuses.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-3">
            {/* Search Bar (Visual) */}
            <div className="relative">
              <Search
                className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
                size={16}
              />
              <input
                type="text"
                placeholder="Search orders..."
                className="pl-10 pr-4 py-2 bg-white border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none w-full sm:w-64"
              />
            </div>

            <div className="flex gap-3">
              <button className="flex items-center gap-2 px-4 py-2 bg-white border border-gray-300 rounded-lg text-sm font-medium text-gray-700 hover:bg-gray-50 transition-colors">
                <Filter size={16} /> Filter
              </button>
              <button className="flex items-center gap-2 px-4 py-2 bg-white border border-gray-300 rounded-lg text-sm font-medium text-gray-700 hover:bg-gray-50 transition-colors">
                <Download size={16} /> Export
              </button>
            </div>
          </div>
        </div>

        {/* Data Container */}
        <div className="bg-white shadow-sm ring-1 ring-gray-900/5 rounded-xl overflow-hidden">
          {/* --- DESKTOP TABLE VIEW --- */}
          <div className="hidden md:block overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-200">
              <thead className="bg-gray-50/50">
                <tr>
                  <th
                    scope="col"
                    className="py-3.5 pl-6 pr-3 text-left text-xs font-semibold uppercase tracking-wide text-gray-500">
                    Order ID
                  </th>
                  <th
                    scope="col"
                    className="px-3 py-3.5 text-left text-xs font-semibold uppercase tracking-wide text-gray-500">
                    Date
                  </th>
                  <th
                    scope="col"
                    className="px-3 py-3.5 text-left text-xs font-semibold uppercase tracking-wide text-gray-500">
                    Customer
                  </th>
                  <th
                    scope="col"
                    className="px-3 py-3.5 text-left text-xs font-semibold uppercase tracking-wide text-gray-500">
                    Total
                  </th>
                  <th
                    scope="col"
                    className="px-3 py-3.5 text-left text-xs font-semibold uppercase tracking-wide text-gray-500">
                    Payment
                  </th>
                  <th
                    scope="col"
                    className="px-3 py-3.5 text-left text-xs font-semibold uppercase tracking-wide text-gray-500">
                    Fulfillment
                  </th>
                  <th
                    scope="col"
                    className="relative py-3.5 pl-3 pr-6 text-right text-xs font-semibold uppercase tracking-wide text-gray-500">
                    Action
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200 bg-white">
                {orders?.map((order) => (
                  <tr key={order._id} className="hover:bg-gray-50 transition-colors group">
                    {/* ID */}
                    <td className="whitespace-nowrap py-4 pl-6 pr-3 text-sm font-medium text-gray-900">
                      <span className="font-mono text-xs text-gray-500">#</span>
                      {order._id.slice(-6).toUpperCase()}
                    </td>

                    {/* Date */}
                    <td className="whitespace-nowrap px-3 py-4 text-sm text-gray-500">
                      <div className="flex items-center gap-2">
                        <Calendar size={14} className="text-gray-400" />
                        {order.createdAt ? order.createdAt.substring(0, 10) : 'N/A'}
                      </div>
                    </td>

                    {/* Customer */}
                    <td className="whitespace-nowrap px-3 py-4 text-sm text-gray-700">
                      <div className="flex flex-col">
                        <span className="font-medium">
                          {order.user ? (
                            order.user.name
                          ) : (
                            <span className="italic text-gray-400">Deleted User</span>
                          )}
                        </span>
                        <span className="text-xs text-gray-400 font-mono">
                          {order.user?._id.slice(0, 8)}
                        </span>
                      </div>
                    </td>

                    {/* Total */}
                    <td className="whitespace-nowrap px-3 py-4 text-sm font-medium text-gray-900">
                      ${order.totalPrice ? order.totalPrice.toFixed(2) : '0.00'}
                    </td>

                    {/* Payment Status */}
                    <td className="whitespace-nowrap px-3 py-4 text-sm">
                      {order.isPaid ? (
                        <span className="inline-flex items-center rounded-full bg-green-50 px-2.5 py-0.5 text-xs font-medium text-green-700 border border-green-200">
                          Paid
                        </span>
                      ) : (
                        <span className="inline-flex items-center rounded-full bg-yellow-50 px-2.5 py-0.5 text-xs font-medium text-yellow-700 border border-yellow-200">
                          Pending
                        </span>
                      )}
                    </td>

                    {/* Delivery Status */}
                    <td className="whitespace-nowrap px-3 py-4 text-sm">
                      {order.isDelivered ? (
                        <span className="inline-flex items-center rounded-full bg-green-50 px-2.5 py-0.5 text-xs font-medium text-green-700 border border-green-200">
                          Delivered
                        </span>
                      ) : (
                        <span className="inline-flex items-center rounded-full bg-gray-100 px-2.5 py-0.5 text-xs font-medium text-gray-600 border border-gray-200">
                          Processing
                        </span>
                      )}
                    </td>

                    {/* Action */}
                    <td className="whitespace-nowrap py-4 pl-3 pr-6 text-right text-sm">
                      <Link
                        to={`/order/${order._id}`}
                        className="inline-flex items-center justify-center rounded-lg border border-gray-200 bg-white px-3 py-1.5 text-xs font-medium text-gray-700 shadow-sm hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 transition-all">
                        Details <ArrowRight size={12} className="ml-1.5" />
                      </Link>
                    </td>
                  </tr>
                ))}

                {(!orders || orders.length === 0) && (
                  <tr>
                    <td colSpan="7" className="py-12 text-center text-gray-400 text-sm">
                      No orders found in the database.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>

          {/* --- MOBILE CARD VIEW --- */}
          <div className="md:hidden divide-y divide-gray-100">
            {orders?.map((order) => (
              <div key={order._id} className="p-4 bg-white space-y-4">
                {/* Top Row: ID and Date */}
                <div className="flex justify-between items-start">
                  <div>
                    <span className="text-xs font-mono text-gray-500 uppercase">
                      #{order._id.slice(-6)}
                    </span>
                    <div className="flex items-center gap-1.5 mt-1">
                      <User size={14} className="text-gray-400" />
                      <span className="text-sm font-semibold text-gray-900">
                        {order.user ? order.user.name : 'Unknown'}
                      </span>
                    </div>
                  </div>
                  <span className="text-xs text-gray-500 bg-gray-50 px-2 py-1 rounded">
                    {order.createdAt ? order.createdAt.substring(0, 10) : 'N/A'}
                  </span>
                </div>

                {/* Middle: Financials and Statuses */}
                <div className="grid grid-cols-2 gap-4 py-2 border-y border-gray-50">
                  <div>
                    <p className="text-xs text-gray-500 mb-1">Total</p>
                    <p className="text-sm font-bold text-gray-900">
                      ${order.totalPrice ? order.totalPrice.toFixed(2) : '0.00'}
                    </p>
                  </div>
                  <div>
                    <p className="text-xs text-gray-500 mb-1">Payment</p>
                    {order.isPaid ? (
                      <span className="text-xs font-medium text-green-700 flex items-center gap-1">
                        <CheckCircle2 size={12} /> Paid
                      </span>
                    ) : (
                      <span className="text-xs font-medium text-yellow-600 flex items-center gap-1">
                        <XCircle size={12} /> Pending
                      </span>
                    )}
                  </div>
                </div>

                {/* Bottom: Delivery & Action */}
                <div className="flex items-center justify-between pt-1">
                  <div className="flex items-center gap-2">
                    {order.isDelivered ? (
                      <span className="inline-flex items-center rounded-full bg-green-50 px-2 py-0.5 text-xs font-medium text-green-700 ring-1 ring-inset ring-green-600/20">
                        Delivered
                      </span>
                    ) : (
                      <span className="inline-flex items-center rounded-full bg-gray-50 px-2 py-0.5 text-xs font-medium text-gray-600 ring-1 ring-inset ring-gray-500/10">
                        Processing
                      </span>
                    )}
                  </div>

                  <Link
                    to={`/order/${order._id}`}
                    className="text-sm font-medium text-indigo-600 hover:text-indigo-800 flex items-center gap-1">
                    View Details <ArrowRight size={14} />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

export default OrderListAdmin
