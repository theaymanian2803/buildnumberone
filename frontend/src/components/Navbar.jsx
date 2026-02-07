import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import {
  User,
  ShoppingBag,
  Menu,
  X,
  ChevronDown,
  LogOut,
  Package,
  UserCircle,
  Settings,
  Shield,
} from 'lucide-react'
import { useSelector, useDispatch } from 'react-redux'
import { useLogoutMutation } from '../slices/userApiSlice'
import { logout } from '../slices/authSlice'
import { resetCart } from './../slices/cartSlice'

const Navbar = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const [isUserMenuOpen, setIsUserMenuOpen] = useState(false)

  const { cartItems } = useSelector((state) => state.cart)
  const { userInfo } = useSelector((state) => state.auth)

  const navigate = useNavigate()
  const dispatch = useDispatch()
  const [logoutApiCall] = useLogoutMutation()

  const logoutHandler = async () => {
    try {
      await logoutApiCall().unwrap()
      dispatch(logout())
      dispatch(resetCart())
      navigate('/')
    } catch (error) {
      console.log(error?.data?.message || error.message)
    }
  }

  const cartCount = cartItems.reduce((acc, item) => acc + Number(item.qty), 0)

  return (
    /* Increased height and Glassy Effect */
    <nav className="fixed w-full z-50 bg-white border-b border-white/20 h-24 md:h-28 flex items-center transition-all duration-500">
      <div className="max-w-[1440px] w-full mx-auto px-6 md:px-12">
        <div className="flex justify-between items-center">
          {/* Logo */}
          <div className="shrink-0">
            <Link to="/" className="flex flex-col items-start group">
              <span className="text-4xl font-black tracking-tighter text-gray-900 leading-none">
                unc
              </span>
              <span className="text-[9px] uppercase tracking-[0.6em] font-black text-gray-400 mt-1 hidden md:block group-hover:text-gray-900 transition-colors">
                code stores
              </span>
            </Link>
          </div>

          {/* Desktop Nav Links - More spacing and refined typography */}
          <div className="hidden md:flex items-center space-x-12">
            {['HOME', 'STORE', 'SERVICES', 'ABOUT'].map((item) => (
              <Link
                key={item}
                to={item === 'HOME' ? '/' : `/${item.toLowerCase().replace(' ', '')}`}
                className="text-[11px] font-black tracking-[0.2em] text-gray-800 hover:text-black transition-all relative group">
                {item}
                <span className="absolute -bottom-2 left-0 w-0 h-0.5 bg-black transition-all group-hover:w-full" />
              </Link>
            ))}
          </div>

          {/* Right Side: User + Cart */}
          <div className="flex items-center space-x-6">
            {/* User Menu */}
            <div
              className="relative"
              onMouseEnter={() => setIsUserMenuOpen(true)}
              onMouseLeave={() => setIsUserMenuOpen(false)}>
              {userInfo ? (
                <button className="flex items-center space-x-3 py-2 px-4 rounded-full bg-white border border-gray-100 shadow-sm hover:shadow-md transition-all active:scale-95">
                  <div className="w-8 h-8 rounded-full bg-zinc-900 flex items-center justify-center text-white">
                    <User className="w-4 h-4" />
                  </div>
                  <span className="text-[10px] font-black uppercase tracking-widest hidden lg:block">
                    Account
                  </span>
                  <ChevronDown
                    className={`w-3 h-3 text-gray-400 transition-transform duration-500 ${
                      isUserMenuOpen ? 'rotate-180' : ''
                    }`}
                  />
                </button>
              ) : (
                <Link
                  to="/login"
                  className="p-3 text-gray-700 hover:text-black hover:bg-white rounded-full transition-all">
                  <User className="w-5 h-5" />
                </Link>
              )}

              {userInfo && isUserMenuOpen && (
                <div className="absolute right-0 mt-0 w-72 pt-4 z-50">
                  <div className="bg-white/95 backdrop-blur-2xl border border-gray-100 rounded-[2rem] shadow-2xl shadow-black/5 overflow-hidden p-2">
                    <div className="px-6 py-4 border-b border-gray-50">
                      <p className="text-[9px] uppercase tracking-[0.3em] text-gray-400 font-black">
                        Authorized Personnel
                      </p>
                      <p className="text-sm font-bold text-gray-900 truncate">{userInfo.name}</p>
                    </div>

                    <div className="py-2">
                      <Link
                        to="/profile"
                        className="flex items-center px-6 py-3 text-[11px] font-bold uppercase tracking-widest text-gray-600 hover:bg-zinc-50 hover:text-black rounded-xl transition-all">
                        <UserCircle className="w-4 h-4 mr-3 opacity-50" /> Profile
                      </Link>
                      <Link
                        to="/shipping"
                        className="flex items-center px-6 py-3 text-[11px] font-bold uppercase tracking-widest text-gray-600 hover:bg-zinc-50 hover:text-black rounded-xl transition-all">
                        <Package className="w-4 h-4 mr-3 opacity-50" /> Shipping
                      </Link>

                      {userInfo.isAdmin && (
                        <>
                          <div className="px-6 py-3 mt-2">
                            <p className="text-[9px] uppercase tracking-[0.3em] text-zinc-900 font-black">
                              Control Panel
                            </p>
                          </div>
                          <Link
                            to="/admin/orderlistadmin"
                            className="flex items-center px-6 py-3 text-[11px] font-bold uppercase tracking-widest text-gray-600 hover:bg-zinc-50 hover:text-black rounded-xl transition-all">
                            <Settings className="w-4 h-4 mr-3 opacity-50" /> Orders
                          </Link>
                          <Link
                            to="/admin/users"
                            className="flex items-center px-6 py-3 text-[11px] font-bold uppercase tracking-widest text-gray-600 hover:bg-zinc-50 hover:text-black rounded-xl transition-all">
                            <Shield className="w-4 h-4 mr-3 opacity-50" /> Users
                          </Link>
                          <Link
                            to="/admin/productlistadmin"
                            className="flex items-center px-6 py-3 text-[11px] font-bold uppercase tracking-widest text-gray-600 hover:bg-zinc-50 hover:text-black rounded-xl transition-all">
                            <Package className="w-4 h-4 mr-3 opacity-50" /> Products
                          </Link>
                        </>
                      )}

                      <button
                        onClick={logoutHandler}
                        className="w-full flex items-center px-6 py-4 text-[11px] font-black uppercase tracking-widest text-red-500 hover:bg-red-50 transition-all border-t border-gray-50 mt-2">
                        <LogOut className="w-4 h-4 mr-3" /> Terminate Session
                      </button>
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Cart - Redesigned for Glassy Look */}
            <Link to="/cart" className="relative group active:scale-90 transition-transform">
              <div className="bg-zinc-900 text-white w-12 h-12 rounded-full flex items-center justify-center shadow-lg shadow-zinc-200 group-hover:bg-black transition-all">
                <ShoppingBag className="w-5 h-5" />
              </div>
              {cartCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-white text-zinc-900 text-[10px] font-black h-5 w-5 rounded-full flex items-center justify-center border border-zinc-900 shadow-sm animate-in zoom-in">
                  {cartCount}
                </span>
              )}
            </Link>

            {/* Mobile Menu Button */}
            <button
              className="md:hidden p-3 text-gray-700 hover:bg-gray-100 rounded-full transition-all"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}>
              {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu Overlay - (Unchanged per instructions) */}
      {isMobileMenuOpen && (
        <div
          className="md:hidden fixed inset-0 z-10000 bg-black/50 "
          onClick={() => setIsMobileMenuOpen(false)}>
          <div
            className="fixed top-0 right-0 w-full max-w-sm h-full bg-white shadow-xl"
            onClick={(e) => e.stopPropagation()}>
            <div className="flex justify-between items-center p-6 border-b border-gray-200">
              <Link to="/" className="flex flex-col items-start group">
                <span className="text-2xl font-black tracking-tighter text-gray-900">unc</span>
                <span className="text-[10px] uppercase tracking-[0.4em] font-bold text-gray-400 -mt-1">
                  code stores
                </span>
              </Link>
              <button onClick={() => setIsMobileMenuOpen(false)} className="text-gray-500">
                <X className="w-6 h-6" />
              </button>
            </div>

            <div className="p-6 space-y-6">
              <Link
                to="/"
                className="block text-lg font-medium text-black hover:text-gray-900 py-2"
                onClick={() => setIsMobileMenuOpen(false)}>
                HOME
              </Link>
              <Link
                to="/store"
                className="block text-lg font-medium text-black hover:text-gray-900 py-2"
                onClick={() => setIsMobileMenuOpen(false)}>
                STORE
              </Link>
              <Link
                to="/services"
                className="block text-lg font-medium text-black hover:text-gray-900 py-2"
                onClick={() => setIsMobileMenuOpen(false)}>
                SERVICES
              </Link>
              <Link
                to="/about"
                className="block text-lg font-medium text-black hover:text-gray-900 py-2"
                onClick={() => setIsMobileMenuOpen(false)}>
                ABOUT
              </Link>

              {userInfo && (
                <>
                  <div className="border-t border-gray-200 pt-4">
                    <p className="text-xs uppercase tracking-widest text-gray-500 mb-2">Account</p>
                    <Link
                      to="/profile"
                      className="flex items-center text-sm text-gray-700 hover:text-gray-900 py-2"
                      onClick={() => setIsMobileMenuOpen(false)}>
                      <UserCircle className="w-5 h-5 mr-3" /> Profile
                    </Link>
                    <Link
                      to="/shipping"
                      className="flex items-center text-sm text-gray-700 hover:text-gray-900 py-2"
                      onClick={() => setIsMobileMenuOpen(false)}>
                      <Package className="w-5 h-5 mr-3" /> Shipping
                    </Link>

                    {userInfo.isAdmin && (
                      <>
                        <div className="pt-2 mt-2 border-t border-gray-200">
                          <p className="text-xs uppercase tracking-widest text-gray-900 font-semibold mb-2">
                            Admin
                          </p>
                          <Link
                            to="/admin/orderlistadmin"
                            className="flex items-center text-sm text-gray-900 hover:text-gray-900 py-2"
                            onClick={() => setIsMobileMenuOpen(false)}>
                            <Settings className="w-5 h-5 mr-3" /> Orders
                          </Link>
                          <Link
                            to="/admin/users"
                            className="flex items-center text-sm text-gray-900 hover:text-gray-900 py-2"
                            onClick={() => setIsMobileMenuOpen(false)}>
                            <Shield className="w-5 h-5 mr-3" /> Users
                          </Link>
                          <Link
                            to="/admin/productlistadmin"
                            className="flex items-center text-sm text-gray-900 hover:text-gray-900 py-2"
                            onClick={() => setIsMobileMenuOpen(false)}>
                            <Package className="w-5 h-5 mr-3" /> Products
                          </Link>
                          <Link
                            to="/admin/reviews"
                            className="flex items-center text-sm text-gray-900 hover:text-gray-900 py-2"
                            onClick={() => setIsMobileMenuOpen(false)}>
                            <Package className="w-5 h-5 mr-3" /> Reviews
                          </Link>
                        </div>
                      </>
                    )}

                    <button
                      onClick={logoutHandler}
                      className="w-full flex items-center text-sm text-red-600 hover:text-red-800 py-2 mt-2">
                      <LogOut className="w-5 h-5 mr-3" /> Logout
                    </button>
                  </div>
                </>
              )}
            </div>
          </div>
        </div>
      )}
    </nav>
  )
}

export default Navbar
