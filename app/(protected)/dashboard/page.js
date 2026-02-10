'use client'
import React from 'react'
import { useSession, signOut } from "next-auth/react";
import { useRouter } from 'next/navigation';

const Page = () => {
    const {data: session, status} = useSession();
    const router = useRouter();

    if(Math.random() > 0.5) {
      throw new Error("Random error");
    } 

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      {/* Header */}
      <header className="bg-white shadow-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex justify-between items-center">
          <div>
            <h1 className="text-3xl font-bold text-gray-800">Dashboard</h1>
            <p className="text-gray-500 text-sm mt-1">Welcome back to your workspace</p>
          </div>
          <button
            onClick={() => signOut()}
            className="bg-red-500 hover:bg-red-600 text-white font-semibold py-2 px-6 rounded-lg transition duration-200"
          >
            Sign Out
          </button>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {status === "authenticated" && session && (
          <>
            {/* Welcome Card */}
            <div className="bg-white rounded-2xl shadow-lg p-8 mb-8 border-l-4 border-blue-500">
              <div className="flex items-center gap-4">
                <div className="w-20 h-20 bg-gradient-to-br from-blue-400 to-indigo-600 rounded-full flex items-center justify-center text-white text-3xl font-bold">
                  {session?.user?.name?.[0] || "U"}
                </div>
                <div>
                  <h2 className="text-2xl font-bold text-gray-800">Welcome, {session?.user?.name || "User"}!</h2>
                  <p className="text-gray-600 mt-1">{session?.user?.email || "No email provided"}</p>
                  <p className="text-sm text-green-600 font-medium mt-2">✓ Authenticated</p>
                </div>
              </div>
            </div>

            {/* Stats Cards */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
              <div className="bg-white rounded-xl shadow-md p-6 hover:shadow-lg transition">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-gray-600 text-sm font-medium">Account Status</p>
                    <h3 className="text-2xl font-bold text-gray-800 mt-2">Active</h3>
                  </div>
                  <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center text-green-600 text-xl">
                    ✓
                  </div>
                </div>
              </div>

              <div className="bg-white rounded-xl shadow-md p-6 hover:shadow-lg transition">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-gray-600 text-sm font-medium">Last Login</p>
                    <h3 className="text-2xl font-bold text-gray-800 mt-2">Today</h3>
                  </div>
                  <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center text-blue-600 text-xl">
                    📅
                  </div>
                </div>
              </div>

              <div className="bg-white rounded-xl shadow-md p-6 hover:shadow-lg transition">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-gray-600 text-sm font-medium">Security</p>
                    <h3 className="text-2xl font-bold text-gray-800 mt-2">Secure</h3>
                  </div>
                  <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center text-blue-600 text-xl">
                    🔒
                  </div>
                </div>
              </div>
            </div>

            {/* Info Section */}
            <div className="bg-white rounded-2xl shadow-lg p-8">
              <h3 className="text-xl font-bold text-gray-800 mb-6">Account Information</h3>
              <div className="space-y-4">
                <div className="flex justify-between items-center pb-4 border-b border-gray-200">
                  <span className="text-gray-600 font-medium">Name</span>
                  <span className="text-gray-800 font-semibold">{session?.user?.name || "Not provided"}</span>
                </div>
                <div className="flex justify-between items-center pb-4 border-b border-gray-200">
                  <span className="text-gray-600 font-medium">Email</span>
                  <span className="text-gray-800 font-semibold">{session?.user?.email || "Not provided"}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-gray-600 font-medium">Authentication</span>
                  <span className="text-green-600 font-semibold">NextAuth.js</span>
                </div>
              </div>
            </div>
          </>
        )}
      </main>
    </div>
  )
}

export default Page