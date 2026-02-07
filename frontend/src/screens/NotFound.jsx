import React from 'react'
import { Link } from 'react-router-dom'
import { ArrowLeft } from 'lucide-react'

function NotFound() {
  return (
    <div className="h-screen bg-[#F8F7F5] text-zinc-900 flex flex-col justify-center items-center px-6 antialiased selection:bg-zinc-200">
      {/* Visual Indicator */}
      <div className="relative mb-8">
        <h1 className="text-[12rem] md:text-[20rem] font-black leading-none tracking-tighter text-white drop-shadow-sm select-none">
          404
        </h1>
        <div className="absolute inset-0 flex items-center justify-center">
          <p className="text-xl md:text-3xl font-serif italic text-zinc-900 normal-case tracking-tight">
            Lost in Archive
          </p>
        </div>
      </div>

      {/* Editorial Text */}
      <div className="max-w-md text-center space-y-6">
        <h2 className="text-[10px] font-black uppercase tracking-[0.5em] text-zinc-400">
          Error Protocol: Resource Not Found
        </h2>
        <p className="text-sm font-bold text-zinc-500 uppercase tracking-widest leading-relaxed">
          The asset you are attempting to access has been <br />
          <span className="text-zinc-900">moved, deleted, or never existed</span> in our <br />
          central registry.
        </p>
      </div>

      {/* Action Button */}
      <div className="mt-16">
        <Link
          to="/"
          className="group flex items-center gap-4 px-12 py-5 bg-zinc-900 text-white text-[10px] font-black uppercase tracking-[0.4em] rounded-full hover:bg-zinc-800 transition-all duration-500 shadow-2xl shadow-zinc-200 active:scale-95">
          <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
          Return to Terminal
        </Link>
      </div>

      {/* Subtle Footer Detail */}
      <footer className="absolute bottom-12">
        <p className="text-[9px] font-black uppercase tracking-[0.3em] text-zinc-300">
          UNC Code Stores © 2026 / All Rights Reserved
        </p>
      </footer>
    </div>
  )
}

export default NotFound
