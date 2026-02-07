import asyncHandler from '../middleware/asyncHandler.js'
import Product from './../models/productModel.js'

// @desc    Fetch all products with pagination & search
const getProducts = asyncHandler(async (req, res) => {
  const pagesize = 8
  const page = Number(req.query.pageNumber) || 1
  const keyword = req.query.keyword
    ? {
        name: {
          $regex: req.query.keyword,
          $options: 'i',
        },
      }
    : {}

  const count = await Product.countDocuments({ ...keyword })

  const products = await Product.find({ ...keyword })
    .limit(pagesize)
    .skip(pagesize * (page - 1))
  return res.json({ products, page, pages: Math.ceil(count / pagesize) })
})

// @desc    Fetch products for home/admin view
const getHomeProducts = asyncHandler(async (req, res) => {
  const products = await Product.find({})
  res.json(products)
})

// @desc    Fetch single product (Public View)
const getProductById = asyncHandler(async (req, res) => {
  const product = await Product.findById(req.params.id).populate('accessories')

  if (product) {
    const productObj = product.toObject()
    // Only show approved reviews on the product page
    productObj.reviews = productObj.reviews.filter((review) => review.isApproved === true)
    return res.json(productObj)
  }

  return res.status(404).json({ message: 'Product not found' })
})

// @desc    Create a product (Initial state)
const createProduct = asyncHandler(async (req, res) => {
  const product = new Product({
    name: 'Sample name',
    price: 0,
    user: req.user._id,
    images: [], // Start with empty array
    brand: 'Sample brand',
    category: 'Sample category',
    instock: 'In Stock',
    countInStock: 0,
    numReviews: 0,
    rating: 0,
    description: 'Sample description',
    accessories: [],
  })
  const createdProduct = await product.save()
  res.status(201).json(createdProduct)
})

// @desc    Update a product
const updateProduct = asyncHandler(async (req, res) => {
  // Destructure images (which is now an array of strings from frontend)
  const { name, price, description, images, brand, category, countInStock, instock, accessories } =
    req.body

  const product = await Product.findById(req.params.id)

  if (product) {
    product.name = name ?? product.name
    product.price = price ?? product.price
    product.description = description ?? product.description

    // Direct assignment of string array
    product.images = images ?? product.images

    product.brand = brand ?? product.brand
    product.category = category ?? product.category
    product.countInStock = countInStock ?? product.countInStock
    product.instock = instock ?? product.instock
    product.accessories = accessories ?? product.accessories

    const updatedProduct = await product.save()
    res.json(updatedProduct)
  } else {
    res.status(404)
    throw new Error('Product not found')
  }
})

const deleteProduct = asyncHandler(async (req, res) => {
  const product = await Product.findById(req.params.id)
  if (product) {
    await product.deleteOne({ _id: product._id })
    res.status(200).json({ message: 'Product removed' })
  } else {
    res.status(404)
    throw new Error('Product not found')
  }
})

const createProductReview = asyncHandler(async (req, res) => {
  const { rating, comment } = req.body
  const product = await Product.findById(req.params.id)

  if (product) {
    const alreadyReviewed = product.reviews.find(
      (review) => review.user.toString() === req.user._id.toString()
    )

    if (alreadyReviewed) {
      res.status(400)
      throw new Error('Product already reviewed')
    }

    const review = {
      name: req.user.name,
      rating: Number(rating),
      comment,
      user: req.user._id,
      isApproved: false,
    }

    product.reviews.push(review)
    await product.save()
    res.status(201).json({ message: 'Review submitted for moderation' })
  } else {
    res.status(404)
    throw new Error('Product not found')
  }
})

export {
  getProducts,
  getProductById,
  createProduct,
  updateProduct,
  deleteProduct,
  createProductReview,
  getHomeProducts,
}
