import React, { useState, useEffect } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { useDispatch, useSelector } from 'react-redux'
import { useRegisterMutation } from '../slices/userApiSlice'
import { setInforForUser } from '../slices/authSlice'
import { toast } from 'react-toastify'

const RegisterForm = () => {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')

  const dispatch = useDispatch()
  const navigate = useNavigate()
  const { search } = useLocation()
  const searchParams = new URLSearchParams(search)
  const redirect = searchParams.get('redirect') || '/'

  const [register, { isLoading }] = useRegisterMutation()
  const { userInfo } = useSelector((state) => state.auth)

  const handleSubmit = async (e) => {
    e.preventDefault()
    try {
      const res = await register({ name, email, password }).unwrap()
      dispatch(setInforForUser({ ...res }))
      toast.success('Account Created Successfully')
    } catch (error) {
      toast.error(error?.data?.message || error.message)
    }
  }

  useEffect(() => {
    if (userInfo) {
      navigate(redirect)
    }
  }, [navigate, redirect, userInfo])

  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center p-6">
      <div className="w-full max-w-[500px]">
        {/* Main Card: Consistent rounded style */}
        <div className="bg-white rounded-[3rem] shadow-xl p-10 md:p-14 border border-gray-100">
          {/* Header Section */}
          <div className="mb-10 relative">
            <div className="flex items-start gap-5">
              {/* Blue Accent Bar */}
              <div className="w-2 h-16 bg-blue-600 rounded-full shadow-lg shadow-blue-200" />
              <div>
                <h1 className="text-5xl font-serif italic tracking-tight text-gray-900 leading-none">
                  Join Us
                </h1>
                <p className="text-sm font-medium text-gray-500 mt-2 ml-1">
                  Create your free account
                </p>
              </div>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="space-y-5">
            {/* Name Field */}
            <div className="space-y-2">
              <label className="text-sm font-bold text-gray-700 block ml-4">Full Name</label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="John Doe"
                className="w-full bg-gray-50 border-2 border-gray-100 p-5 rounded-3xl text-sm font-semibold text-gray-900 focus:bg-white focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10 transition-all outline-none placeholder:text-gray-400"
                required
              />
            </div>

            {/* Email Field */}
            <div className="space-y-2">
              <label className="text-sm font-bold text-gray-700 block ml-4">Email</label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="name@example.com"
                className="w-full bg-gray-50 border-2 border-gray-100 p-5 rounded-3xl text-sm font-semibold text-gray-900 focus:bg-white focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10 transition-all outline-none placeholder:text-gray-400"
                required
              />
            </div>

            {/* Password Field */}
            <div className="space-y-2">
              <label className="text-sm font-bold text-gray-700 block ml-4">Password</label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full bg-gray-50 border-2 border-gray-100 p-5 rounded-3xl text-sm font-semibold text-gray-900 focus:bg-white focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10 transition-all outline-none placeholder:text-gray-400"
                required
              />
            </div>

            <div className="pt-4">
              {/* Submit Button */}
              <button
                type="submit"
                disabled={isLoading}
                className="w-full py-5 bg-blue-600 text-white text-sm font-bold uppercase tracking-wider rounded-3xl hover:bg-blue-700 hover:shadow-lg hover:shadow-blue-500/30 transition-all active:scale-[0.98] disabled:opacity-50 disabled:cursor-not-allowed">
                {isLoading ? 'Creating Account...' : 'Sign Up'}
              </button>
            </div>
          </form>

          {/* Footer Navigation */}
          <div className="mt-10 pt-8 border-t border-gray-100 flex flex-col items-center">
            <p className="text-sm text-gray-500 font-medium mb-2">Already have an account?</p>
            <Link
              to={redirect ? `/login?redirect=${redirect}` : '/login'}
              className="text-base font-bold text-blue-600 hover:text-blue-800 transition-colors border-b-2 border-transparent hover:border-blue-600">
              Login Here
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}

export default RegisterForm
