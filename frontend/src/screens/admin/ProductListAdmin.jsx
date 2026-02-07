import React, { useEffect } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import {
  SquarePen,
  Trash,
  Plus,
  RefreshCw,
  Database,
  Search,
  Filter,
  MoreHorizontal,
  Package,
  Tag,
  Layers,
} from 'lucide-react'
import { toast } from 'react-toastify'
import {
  useCreateProductMutation,
  useDeleteProductMutation,
  useGetProductsForHomeQuery,
} from '../../slices/productSlice'

function ProductListAdmin() {
  const navigate = useNavigate()

  // 1. Hook Definitions
  const { data: products, isLoading, error, refetch, isFetching } = useGetProductsForHomeQuery()
  const [createProduct, { isLoading: loadingCreate }] = useCreateProductMutation()
  const [deleteProduct, { isLoading: loadingDelete }] = useDeleteProductMutation()

  // 2. Action Handlers
  const deleteHandler = (id) => async () => {
    if (window.confirm('PERMANENT DELETION: Are you sure?')) {
      try {
        await deleteProduct(id).unwrap()
        refetch()
        toast.success('Asset Purged')
      } catch (err) {
        toast.error(err?.data?.message || 'Deletion Failed')
      }
    }
  }

  const createProductHandler = async () => {
    try {
      const result = await createProduct().unwrap()
      refetch()
      toast.success('Sample Entry Created')
      navigate(`/admin/product/${result._id}/edit`)
    } catch (err) {
      toast.error(err?.data?.message || 'Creation Failed')
    }
  }

  // 3. Conditional Rendering
  if (isLoading)
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center pt-20">
        <div className="flex flex-col items-center gap-3 text-gray-500">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-indigo-600"></div>
          <span className="text-sm font-medium animate-pulse">Syncing Inventory...</span>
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
            <h1 className="text-2xl font-bold tracking-tight text-gray-900">Products</h1>
            <p className="text-sm text-gray-500 mt-1">
              Manage your product catalog, pricing, and inventory.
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
                placeholder="Search products..."
                className="pl-10 pr-4 py-2 bg-white border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none w-full sm:w-64"
              />
            </div>

            <div className="flex gap-2">
              <button
                onClick={() => refetch()}
                className="flex items-center gap-2 px-3 py-2 bg-white border border-gray-300 rounded-lg text-sm font-medium text-gray-700 hover:bg-gray-50 transition-colors"
                title="Sync Database">
                <RefreshCw size={16} className={isFetching ? 'animate-spin' : ''} />
              </button>

              <button
                onClick={createProductHandler}
                disabled={loadingCreate}
                className="flex items-center gap-2 px-4 py-2 bg-gray-900 text-white rounded-lg text-sm font-medium hover:bg-gray-800 transition-all shadow-sm disabled:opacity-50">
                <Plus size={16} />
                {loadingCreate ? 'Creating...' : 'Add Product'}
              </button>
            </div>
          </div>
        </div>

        {/* Error State View */}
        {error && (
          <div className="bg-red-50 border border-red-100 rounded-lg p-4 mb-6 flex items-start gap-3">
            <div className="text-red-500 mt-0.5">
              <Database size={18} />
            </div>
            <div>
              <h3 className="text-sm font-bold text-red-800">Connection Error</h3>
              <p className="text-xs text-red-600 mt-1">
                {error?.data?.message || 'Check your MongoDB Atlas whitelist/connection string.'}
              </p>
            </div>
          </div>
        )}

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
                    Product Name
                  </th>
                  <th
                    scope="col"
                    className="px-3 py-3.5 text-left text-xs font-semibold uppercase tracking-wide text-gray-500">
                    Status
                  </th>
                  <th
                    scope="col"
                    className="px-3 py-3.5 text-left text-xs font-semibold uppercase tracking-wide text-gray-500">
                    Inventory
                  </th>
                  <th
                    scope="col"
                    className="px-3 py-3.5 text-left text-xs font-semibold uppercase tracking-wide text-gray-500">
                    Category
                  </th>
                  <th
                    scope="col"
                    className="px-3 py-3.5 text-left text-xs font-semibold uppercase tracking-wide text-gray-500">
                    Price
                  </th>
                  <th
                    scope="col"
                    className="relative py-3.5 pl-3 pr-6 text-right text-xs font-semibold uppercase tracking-wide text-gray-500">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200 bg-white">
                {products?.map((product) => (
                  <tr key={product._id} className="hover:bg-gray-50 transition-colors group">
                    {/* Product Name & Image placeholder */}
                    <td className="whitespace-nowrap py-4 pl-6 pr-3">
                      <div className="flex items-center">
                        <div className="h-10 w-10 flex-shrink-0 rounded bg-gray-100 border border-gray-200 flex items-center justify-center text-gray-400">
                          <Package size={20} />
                        </div>
                        <div className="ml-4">
                          <div className="font-medium text-gray-900 text-sm">{product.name}</div>
                          <div className="text-gray-500 text-xs">{product.brand}</div>
                        </div>
                      </div>
                    </td>

                    {/* Status (Mock logic based on stock if available, else Active) */}
                    <td className="whitespace-nowrap px-3 py-4 text-sm">
                      <span className="inline-flex items-center rounded-full bg-green-50 px-2 py-1 text-xs font-medium text-green-700 ring-1 ring-inset ring-green-600/20">
                        Active
                      </span>
                    </td>

                    {/* Inventory (Mock placeholder or real if in object) */}
                    <td className="whitespace-nowrap px-3 py-4 text-sm text-gray-500">
                      <span className="text-gray-900 font-medium">--</span> in stock
                    </td>

                    {/* Category */}
                    <td className="whitespace-nowrap px-3 py-4 text-sm text-gray-500">
                      <div className="flex items-center gap-1.5">
                        <Tag size={14} className="text-gray-400" />
                        {product.category}
                      </div>
                    </td>

                    {/* Price */}
                    <td className="whitespace-nowrap px-3 py-4 text-sm font-medium text-gray-900">
                      MAD {product.price}
                    </td>

                    {/* Actions */}
                    <td className="whitespace-nowrap py-4 pl-3 pr-6 text-right text-sm font-medium">
                      <div className="flex justify-end gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                        <Link
                          to={`/admin/product/${product._id}/edit`}
                          className="text-gray-400 hover:text-indigo-600 p-1 transition-colors"
                          title="Edit">
                          <SquarePen size={18} />
                        </Link>
                        <button
                          onClick={deleteHandler(product._id)}
                          disabled={loadingDelete}
                          className="text-gray-400 hover:text-red-600 p-1 transition-colors"
                          title="Delete">
                          <Trash size={18} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}

                {(!products || products.length === 0) && (
                  <tr>
                    <td colSpan="6" className="py-12 text-center text-gray-400 text-sm">
                      No products found. Click "Add Product" to create one.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>

          {/* --- MOBILE CARD VIEW --- */}
          <div className="md:hidden divide-y divide-gray-100">
            {products?.map((product) => (
              <div key={product._id} className="p-4 bg-white space-y-3">
                <div className="flex items-start justify-between">
                  <div className="flex items-center gap-3">
                    <div className="h-10 w-10 flex-shrink-0 rounded bg-gray-100 border border-gray-200 flex items-center justify-center text-gray-400">
                      <Package size={20} />
                    </div>
                    <div>
                      <h3 className="text-sm font-semibold text-gray-900">{product.name}</h3>
                      <p className="text-xs text-gray-500">{product.brand}</p>
                    </div>
                  </div>
                  <span className="inline-flex items-center rounded-full bg-green-50 px-2 py-0.5 text-xs font-medium text-green-700 ring-1 ring-inset ring-green-600/20">
                    Active
                  </span>
                </div>

                <div className="grid grid-cols-2 gap-4 py-2 border-t border-gray-50 mt-2">
                  <div>
                    <p className="text-xs text-gray-500 mb-0.5">Price</p>
                    <p className="text-sm font-bold text-gray-900">MAD {product.price}</p>
                  </div>
                  <div>
                    <p className="text-xs text-gray-500 mb-0.5">Category</p>
                    <p className="text-sm text-gray-700 flex items-center gap-1">
                      <Tag size={12} /> {product.category}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-2 pt-1">
                  <Link
                    to={`/admin/product/${product._id}/edit`}
                    className="flex-1 flex items-center justify-center gap-2 rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm font-medium text-gray-700 shadow-sm hover:bg-gray-50">
                    <SquarePen size={16} /> Edit
                  </Link>
                  <button
                    onClick={deleteHandler(product._id)}
                    disabled={loadingDelete}
                    className="flex-1 flex items-center justify-center gap-2 rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-sm font-medium text-red-600 shadow-sm hover:bg-red-100">
                    <Trash size={16} /> Delete
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

export default ProductListAdmin
