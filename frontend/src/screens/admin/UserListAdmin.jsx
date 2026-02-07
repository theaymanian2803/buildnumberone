import React, { useState, useEffect } from 'react'
import { useNavigate, useParams, Link } from 'react-router-dom'
import { toast } from 'react-toastify'
import { ArrowLeft, User, Mail, Shield, Check, Save, Loader2 } from 'lucide-react'
import { useGetUsersDetailsQuery, useUpdateUserMutation } from '../../slices/userApiSlice'

function UserListAdmin() {
  const { id: userId } = useParams()
  const navigate = useNavigate()

  // --- State Configuration ---
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [isAdmin, setIsAdmin] = useState(false)

  const { data: user, isLoading, error } = useGetUsersDetailsQuery(userId)
  const [updateUser, { isLoading: updateLoading }] = useUpdateUserMutation()

  useEffect(() => {
    if (user) {
      setName(user.name)
      setEmail(user.email)
      setIsAdmin(user.isAdmin)
    }
  }, [user])

  const handleSubmit = async (e) => {
    e.preventDefault()
    try {
      await updateUser({
        userId,
        name,
        email,
        isAdmin,
      })
      toast.success('User updated successfully')
      navigate('/admin/users')
    } catch (error) {
      toast.error(error?.data?.message || 'Something went wrong')
    }
  }

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <Loader2 className="animate-spin text-indigo-600" size={32} />
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-100 flex flex-col justify-center py-12 sm:px-6 lg:px-8 font-sans">
      {/* Back Button (Floating above) */}
      <div className="sm:mx-auto sm:w-full sm:max-w-md mb-6">
        <Link
          to="/admin/users"
          className="flex items-center text-sm font-medium text-gray-500 hover:text-gray-900 transition-colors">
          <ArrowLeft size={16} className="mr-2" />
          Back to Users
        </Link>
      </div>

      <div className="sm:mx-auto sm:w-full sm:max-w-md">
        {/* Main Card with Depth (Shadow-xl) */}
        <div className="bg-white py-8 px-4 shadow-2xl rounded-2xl sm:px-10 border border-gray-100 relative overflow-hidden">
          {/* Decorative Top Accent */}
          <div className="absolute top-0 left-0 w-full h-1.5 bg-gradient-to-r from-indigo-500 to-purple-600"></div>

          <div className="mb-8 text-center">
            <h2 className="text-2xl font-bold text-gray-900 tracking-tight">Edit User Profile</h2>
            <p className="mt-2 text-xs text-gray-500 uppercase tracking-widest font-semibold">
              ID: {userId}
            </p>
          </div>

          <form className="space-y-6" onSubmit={handleSubmit}>
            {/* Name Field */}
            <div>
              <label htmlFor="name" className="block text-sm font-medium text-gray-700">
                Full Name
              </label>
              <div className="mt-1 relative rounded-md shadow-sm">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <User className="h-5 w-5 text-gray-400" aria-hidden="true" />
                </div>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="block w-full pl-10 sm:text-sm border-gray-300 rounded-lg focus:ring-indigo-500 focus:border-indigo-500 py-3 bg-gray-50 focus:bg-white transition-colors border"
                  placeholder="John Doe"
                />
              </div>
            </div>

            {/* Email Field */}
            <div>
              <label htmlFor="email" className="block text-sm font-medium text-gray-700">
                Email Address
              </label>
              <div className="mt-1 relative rounded-md shadow-sm">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <Mail className="h-5 w-5 text-gray-400" aria-hidden="true" />
                </div>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="block w-full pl-10 sm:text-sm border-gray-300 rounded-lg focus:ring-indigo-500 focus:border-indigo-500 py-3 bg-gray-50 focus:bg-white transition-colors border"
                  placeholder="john@example.com"
                />
              </div>
            </div>

            {/* Admin Toggle - Styled as a distinct block */}
            <div className="relative flex items-center justify-between py-4 px-4 bg-gray-50 rounded-xl border border-gray-200">
              <div className="flex items-center">
                <div
                  className={`flex-shrink-0 p-2 rounded-full ${isAdmin ? 'bg-indigo-100 text-indigo-600' : 'bg-gray-200 text-gray-500'}`}>
                  <Shield className="h-6 w-6" />
                </div>
                <div className="ml-3">
                  <p className="text-sm font-bold text-gray-900">Administrator</p>
                  <p className="text-xs text-gray-500">Full access privileges</p>
                </div>
              </div>

              <button
                type="button"
                onClick={() => setIsAdmin(!isAdmin)}
                className={`${
                  isAdmin ? 'bg-indigo-600' : 'bg-gray-200'
                } relative inline-flex h-6 w-11 flex-shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2`}>
                <span
                  aria-hidden="true"
                  className={`${
                    isAdmin ? 'translate-x-5' : 'translate-x-0'
                  } pointer-events-none inline-block h-5 w-5 transform rounded-full bg-white shadow ring-0 transition duration-200 ease-in-out`}
                />
              </button>
            </div>

            {error && (
              <div className="rounded-md bg-red-50 p-4 border border-red-100">
                <div className="flex">
                  <div className="ml-3">
                    <h3 className="text-sm font-medium text-red-800">Error updating user</h3>
                    <div className="mt-2 text-sm text-red-700">
                      <p>{error?.data?.message || error.message}</p>
                    </div>
                  </div>
                </div>
              </div>
            )}

            <div>
              <button
                type="submit"
                disabled={updateLoading}
                className="w-full flex justify-center py-3 px-4 border border-transparent rounded-xl shadow-lg text-sm font-medium text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 disabled:opacity-50 disabled:cursor-not-allowed transition-all transform hover:-translate-y-0.5">
                {updateLoading ? <Loader2 className="animate-spin h-5 w-5" /> : <>Save Changes</>}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  )
}

export default UserListAdmin
