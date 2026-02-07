import React, { useState } from 'react'
import { Plus, SquarePen, Trash, Check, X } from 'lucide-react'
import { Link } from 'react-router-dom'
import { useGetUsersQuery, useDeleteUserMutation } from '../../slices/userApiSlice'
import { toast } from 'react-toastify'

function UsersAdminScreen() {
  const { data: users, isLoading, error, refetch } = useGetUsersQuery()

  const [deleteUser, { isLoading: loadingDelete }] = useDeleteUserMutation()

  const deleteHandler = (id) => async (e) => {
    if (window.confirm('Are you sure you want to delete this user?')) {
      try {
        await deleteUser(id).unwrap()
        refetch()
        toast.success('User deleted successfully')
      } catch (error) {
        toast.error(error?.data?.message || error.message || 'Failed to delete user')
      }
    }
  }

  return (
    <div className="min-h-screen bg-gray-50 font-sans text-gray-900">
      {/* Container with top margin for Navbar */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-33 pb-12">
        {/* Header Section */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-8">
          <div>
            <h1 className="text-2xl font-bold tracking-tight text-gray-900">Users</h1>
            <p className="text-sm text-gray-500 mt-1">Manage your team and customers.</p>
          </div>
          {/* Visual Add Button */}
          <button className="inline-flex items-center justify-center rounded-lg bg-gray-900 px-4 py-2 text-sm font-semibold text-white shadow-sm hover:bg-gray-700 transition-all focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gray-900 w-full sm:w-auto">
            <Plus className="-ml-0.5 mr-2 h-4 w-4" aria-hidden="true" />
            Add User
          </button>
        </div>

        {/* Content Area */}
        <div className="bg-white shadow-sm ring-1 ring-gray-900/5 rounded-xl overflow-hidden">
          {isLoading ? (
            <div className="p-12 text-center text-gray-500 text-sm animate-pulse">
              Loading user data...
            </div>
          ) : error ? (
            <div className="p-8 text-center bg-red-50 text-red-600 text-sm">
              {error?.data?.message || 'Error loading users'}
            </div>
          ) : (
            <>
              {/* --- DESKTOP VIEW (Table) --- */}
              <div className="hidden md:block overflow-x-auto">
                <table className="min-w-full divide-y divide-gray-200">
                  <thead className="bg-gray-50">
                    <tr>
                      <th
                        scope="col"
                        className="py-3.5 pl-4 pr-3 text-left text-xs font-semibold uppercase tracking-wide text-gray-500 sm:pl-6">
                        User Profile
                      </th>
                      <th
                        scope="col"
                        className="px-3 py-3.5 text-left text-xs font-semibold uppercase tracking-wide text-gray-500">
                        Email
                      </th>
                      <th
                        scope="col"
                        className="px-3 py-3.5 text-left text-xs font-semibold uppercase tracking-wide text-gray-500">
                        Role
                      </th>
                      <th
                        scope="col"
                        className="px-3 py-3.5 text-right text-xs font-semibold uppercase tracking-wide text-gray-500">
                        Actions
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-200 bg-white">
                    {users?.map((user) => (
                      <tr key={user._id} className="hover:bg-gray-50 transition-colors">
                        <td className="whitespace-nowrap py-4 pl-4 pr-3 text-sm font-medium text-gray-900 sm:pl-6">
                          {user.name}
                          <div className="text-xs text-gray-400 font-mono mt-0.5">
                            ID: {user._id}
                          </div>
                        </td>
                        <td className="whitespace-nowrap px-3 py-4 text-sm text-gray-500">
                          {user.email}
                        </td>
                        <td className="whitespace-nowrap px-3 py-4 text-sm">
                          {user.isAdmin ? (
                            <span className="inline-flex items-center rounded-full bg-green-50 px-2 py-1 text-xs font-medium text-green-700 ring-1 ring-inset ring-green-600/20">
                              <Check size={12} className="mr-1" /> Admin
                            </span>
                          ) : (
                            <span className="inline-flex items-center rounded-full bg-gray-50 px-2 py-1 text-xs font-medium text-gray-600 ring-1 ring-inset ring-gray-500/10">
                              User
                            </span>
                          )}
                        </td>
                        <td className="relative whitespace-nowrap py-4 pl-3 pr-4 text-right text-sm font-medium sm:pr-6">
                          <div className="flex justify-end gap-2">
                            <Link
                              to={`/admin/user/${user._id}/edit`}
                              className="text-gray-400 hover:text-indigo-600 transition-colors p-1">
                              <SquarePen size={18} />
                            </Link>
                            <button
                              onClick={deleteHandler(user._id)}
                              className="text-gray-400 hover:text-red-600 transition-colors p-1">
                              <Trash size={18} />
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              {/* --- MOBILE VIEW (Cards) --- */}
              <div className="md:hidden divide-y divide-gray-100">
                {users?.map((user) => (
                  <div key={user._id} className="p-4 space-y-3">
                    <div className="flex items-center justify-between">
                      <div>
                        <h3 className="text-sm font-semibold text-gray-900">{user.name}</h3>
                        <p className="text-xs text-gray-500 font-mono mt-0.5">{user._id}</p>
                      </div>
                      {user.isAdmin ? (
                        <span className="inline-flex items-center rounded-full bg-green-50 px-2 py-1 text-xs font-medium text-green-700 ring-1 ring-inset ring-green-600/20">
                          Admin
                        </span>
                      ) : (
                        <span className="inline-flex items-center rounded-full bg-gray-50 px-2 py-1 text-xs font-medium text-gray-600 ring-1 ring-inset ring-gray-500/10">
                          User
                        </span>
                      )}
                    </div>

                    <div className="text-sm text-gray-600 break-all">{user.email}</div>

                    <div className="flex items-center gap-3 pt-2 border-t border-gray-50 mt-2">
                      <Link
                        to={`/admin/user/${user._id}/edit`}
                        className="flex-1 flex items-center justify-center gap-2 rounded-md bg-white px-3 py-2 text-sm font-semibold text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 hover:bg-gray-50">
                        <SquarePen size={16} /> Edit
                      </Link>
                      <button
                        onClick={deleteHandler(user._id)}
                        className="flex-1 flex items-center justify-center gap-2 rounded-md bg-white px-3 py-2 text-sm font-semibold text-red-600 shadow-sm ring-1 ring-inset ring-red-100 hover:bg-red-50">
                        <Trash size={16} /> Delete
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  )
}

export default UsersAdminScreen
