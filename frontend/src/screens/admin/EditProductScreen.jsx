import React, { useState, useEffect } from 'react'
import { useNavigate, useParams, Link } from 'react-router-dom'
import { toast } from 'react-toastify'
import { Search, X, Plus, ArrowLeft, Save, ImageIcon, Trash2, Link as LinkIcon } from 'lucide-react'
import {
  useUpdateProductMutation,
  useGetProductDetailsQuery,
  useGetProductsQuery,
} from '../../slices/productSlice'

function EditProductScreen() {
  const { id: productId } = useParams()
  const navigate = useNavigate()

  // --- State Configuration ---
  const [name, setName] = useState('')
  const [price, setPrice] = useState('')

  // Images are now just an array of strings (URLs)
  const [images, setImages] = useState([])
  const [imageInput, setImageInput] = useState('')

  const [brand, setBrand] = useState('')
  const [category, setCategory] = useState('')
  const [countInStock, setCountInStock] = useState('')
  const [description, setDescription] = useState('')

  // --- Accessories State ---
  const [accessories, setAccessories] = useState([])
  const [accessorySearch, setAccessorySearch] = useState('')

  // --- API Hooks ---
  const { data: product, isLoading } = useGetProductDetailsQuery(productId)
  const { data: searchData } = useGetProductsQuery({ keyword: accessorySearch })

  const [updateProduct, { isLoading: loadingUpdate }] = useUpdateProductMutation()

  useEffect(() => {
    if (product) {
      setName(product.name || '')
      setPrice(product.price || '')
      setImages(product.images || [])
      setBrand(product.brand || '')
      setCategory(product.category || '')
      setCountInStock(product.countInStock || '')
      setDescription(product.description || '')
      setAccessories(product.accessories || [])
    }
  }, [product])

  // --- Handlers ---
  const addImageHandler = (e) => {
    e.preventDefault()
    if (!imageInput.trim()) return
    setImages((prev) => [...prev, imageInput.trim()])
    setImageInput('')
  }

  const removeImageHandler = (indexToRemove) => {
    setImages(images.filter((_, index) => index !== indexToRemove))
  }

  const addAccessoryHandler = (acc) => {
    if (accessories.find((a) => a._id === acc._id)) {
      toast.warning('Accessory already linked')
      return
    }
    setAccessories([...accessories, acc])
    setAccessorySearch('')
  }

  const removeAccessoryHandler = (id) => {
    setAccessories(accessories.filter((a) => a._id !== id))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    try {
      await updateProduct({
        productId,
        name,
        price,
        images,
        brand,
        category,
        countInStock,
        description,
        accessories: accessories.map((a) => a._id),
      }).unwrap()

      toast.success('Product updated successfully')
      navigate('/admin/productlistadmin')
    } catch (err) {
      toast.error(err?.data?.message || 'Update failed')
    }
  }

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-gray-900"></div>
      </div>
    )
  }

  return (
    <div className="bg-gray-50 min-h-screen font-sans text-gray-900 pb-20">
      {/* --- Top Navigation Bar (FIXED: Removed sticky top-0) --- */}
      <div className="bg-gray-50 border-b border-gray-200 px-4 py-4 sm:px-6 lg:px-8">
        <div className="max-w-5xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-4">
            <Link
              to="/admin/productlistadmin"
              className="p-2 -ml-2 hover:bg-gray-200 rounded-lg transition-colors text-gray-500">
              <ArrowLeft size={20} />
            </Link>
            <h1 className="text-xl font-bold tracking-tight text-gray-900">Edit Product</h1>
          </div>
          {/* Top Save Button */}
          <button
            onClick={handleSubmit}
            disabled={loadingUpdate}
            className="flex items-center gap-2 bg-gray-900 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-gray-800 disabled:opacity-50 transition-all shadow-sm">
            {loadingUpdate ? (
              <span className="animate-pulse">Saving...</span>
            ) : (
              <>
                <Save size={16} /> Save Changes
              </>
            )}
          </button>
        </div>
      </div>

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <form onSubmit={handleSubmit} className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* --- LEFT COLUMN (Main Info) --- */}
          <div className="lg:col-span-2 space-y-6">
            {/* Card 1: Basic Details */}
            <div className="bg-white rounded-xl border border-gray-200 shadow-sm p-6">
              <div className="space-y-4">
                <div>
                  <label className="block text-xs font-semibold text-gray-600 uppercase tracking-wide mb-1.5">
                    Title
                  </label>
                  <input
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-gray-600 uppercase tracking-wide mb-1.5">
                    Description
                  </label>
                  <textarea
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    rows={6}
                    className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all resize-none"
                  />
                </div>
              </div>
            </div>

            {/* Card 2: Media (URL Based) */}
            <div className="bg-white rounded-xl border border-gray-200 shadow-sm p-6">
              <div className="flex flex-col gap-4">
                <label className="text-sm font-semibold text-gray-900">
                  Media (Cloudflare Links)
                </label>

                {/* URL Input Section */}
                <div className="flex gap-2">
                  <div className="relative flex-1">
                    <div className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400">
                      <LinkIcon size={16} />
                    </div>
                    <input
                      type="text"
                      value={imageInput}
                      onChange={(e) => setImageInput(e.target.value)}
                      placeholder="https://imagedelivery.net/..."
                      className="w-full pl-10 pr-3 py-2 text-sm border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
                    />
                  </div>
                  <button
                    type="button"
                    onClick={addImageHandler}
                    className="bg-blue-600 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-blue-700 transition-colors flex items-center gap-1">
                    <Plus size={16} /> Add
                  </button>
                </div>

                {/* Image Grid */}
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mt-2">
                  {images.length === 0 && (
                    <div className="col-span-full py-8 border-2 border-dashed border-gray-200 rounded-xl flex flex-col items-center justify-center text-gray-400 bg-gray-50/50">
                      <ImageIcon size={32} className="mb-2 opacity-50" />
                      <span className="text-xs">No images added</span>
                    </div>
                  )}

                  {images.map((imgUrl, index) => (
                    <div
                      key={index}
                      className="group relative aspect-square bg-gray-100 rounded-lg overflow-hidden border border-gray-200">
                      <img src={imgUrl} alt="Product" className="w-full h-full object-cover" />
                      <button
                        type="button"
                        onClick={() => removeImageHandler(index)}
                        className="absolute top-2 right-2 bg-white/90 p-1.5 rounded-md text-red-600 opacity-0 group-hover:opacity-100 transition-opacity hover:bg-red-50 shadow-sm">
                        <Trash2 size={14} />
                      </button>
                      <div className="absolute bottom-0 left-0 right-0 bg-black/50 text-white text-[10px] p-1 truncate px-2">
                        {index + 1}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Card 3: Accessories */}
            <div className="bg-white rounded-xl border border-gray-200 shadow-sm p-6 overflow-visible">
              <label className="block text-sm font-semibold text-gray-900 mb-4">
                Related Products / Accessories
              </label>

              <div className="relative mb-4">
                <div className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400">
                  <Search size={16} />
                </div>
                <input
                  type="text"
                  placeholder="Search products..."
                  value={accessorySearch}
                  onChange={(e) => setAccessorySearch(e.target.value)}
                  className="w-full pl-10 pr-4 py-2 text-sm border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none"
                />

                {/* Search Dropdown */}
                {accessorySearch && searchData?.products && searchData.products.length > 0 && (
                  <div className="absolute z-10 w-full mt-1 bg-white rounded-lg shadow-xl border border-gray-100 max-h-60 overflow-y-auto">
                    {searchData.products.map((acc) => (
                      <div
                        key={acc._id}
                        onClick={() => addAccessoryHandler(acc)}
                        className="flex items-center justify-between px-4 py-2.5 hover:bg-gray-50 cursor-pointer border-b border-gray-50 last:border-0">
                        <span className="text-sm text-gray-700">{acc.name}</span>
                        <Plus size={14} className="text-blue-600" />
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {/* Selected Accessories Tags */}
              <div className="flex flex-wrap gap-2">
                {accessories.length === 0 && (
                  <p className="text-sm text-gray-400 italic">No accessories linked.</p>
                )}
                {accessories.map((acc) => (
                  <span
                    key={acc._id}
                    className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium bg-gray-100 text-gray-700 border border-gray-200">
                    {acc.name}
                    <button
                      type="button"
                      onClick={() => removeAccessoryHandler(acc._id)}
                      className="hover:text-red-600 transition-colors">
                      <X size={12} />
                    </button>
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* --- RIGHT COLUMN (Sidebar) --- */}
          <div className="space-y-6">
            {/* Card 4: Status & Organization */}
            <div className="bg-white rounded-xl border border-gray-200 shadow-sm p-6">
              <h3 className="text-sm font-semibold text-gray-900 mb-4">Organization</h3>

              <div className="space-y-4">
                <div>
                  <label className="block text-xs font-medium text-gray-500 mb-1.5">Brand</label>
                  <input
                    type="text"
                    value={brand}
                    onChange={(e) => setBrand(e.target.value)}
                    className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-blue-500 outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-gray-500 mb-1.5">Category</label>
                  <input
                    type="text"
                    value={category}
                    onChange={(e) => setCategory(e.target.value)}
                    className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-blue-500 outline-none"
                  />
                </div>
              </div>
            </div>

            {/* Card 5: Pricing & Inventory */}
            <div className="bg-white rounded-xl border border-gray-200 shadow-sm p-6">
              <h3 className="text-sm font-semibold text-gray-900 mb-4">Pricing & Inventory</h3>

              <div className="space-y-4">
                <div>
                  <label className="block text-xs font-medium text-gray-500 mb-1.5">
                    Price (MAD)
                  </label>
                  <div className="relative">
                    <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 text-sm">
                      MAD
                    </span>
                    <input
                      type="number"
                      value={price}
                      onChange={(e) => setPrice(e.target.value)}
                      className="w-full border border-gray-300 rounded-lg pl-12 pr-3 py-2 text-sm focus:ring-2 focus:ring-blue-500 outline-none"
                      placeholder="0.00"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-medium text-gray-500 mb-1.5">
                    Count in Stock
                  </label>
                  <input
                    type="number"
                    value={countInStock}
                    onChange={(e) => setCountInStock(e.target.value)}
                    className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-blue-500 outline-none"
                    placeholder="0"
                  />
                </div>
              </div>
            </div>

            {/* Bottom Save Button (NEW ADDITION) */}
            <button
              onClick={handleSubmit}
              disabled={loadingUpdate}
              className="w-full flex items-center justify-center gap-2 bg-gray-900 text-white px-4 py-3 rounded-xl text-sm font-medium hover:bg-gray-800 disabled:opacity-50 transition-all shadow-sm">
              {loadingUpdate ? (
                <span className="animate-pulse">Saving...</span>
              ) : (
                <>
                  <Save size={16} /> Save Product
                </>
              )}
            </button>

            <div className="text-xs text-gray-400 text-center pt-2">
              Global Registry ID: {productId}
            </div>
          </div>
        </form>
      </div>
    </div>
  )
}

export default EditProductScreen
