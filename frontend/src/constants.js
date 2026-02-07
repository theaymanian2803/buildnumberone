// Automatically detects if you are on localhost or the live server
export const BASE_URL =
  window.location.hostname === 'localhost'
    ? 'http://localhost:5000'
    : 'https://fullstack-project-scaling.onrender.com'

export const PRODUCT_URL = '/api/products'
export const USERS_URL = '/api/users'
export const ORDERS_URL = '/api/orders'
export const PAYPAL_URL = '/api/config/paypal'
export const UPLOAD_URL = '/api/uploads'
export const CONTACT_URL = '/api/contact'
export const COMPONENT_URL = '/api/components'
export const REVIEWS_URL = '/api/reviews'
