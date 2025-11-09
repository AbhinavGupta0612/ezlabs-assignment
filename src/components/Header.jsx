import React from 'react'
export default function Header() {
  return (
    <header className="flex items-center justify-between px-6 py-4 shadow-sm bg-white sticky top-0 z-10">
      <h1 className="text-2xl font-bold text-blue-600">EZ Labs</h1>
      <nav className="hidden md:flex gap-6 text-gray-700">
        <a href="#home" className="hover:text-blue-500">Home</a>
        <a href="#about" className="hover:text-blue-500">About</a>
        <a href="#contact" className="hover:text-blue-500">Contact</a>
      </nav>
      <div className="md:hidden">
        <button aria-label="open menu" className="px-3 py-2 rounded bg-blue-50">Menu</button>
      </div>
    </header>
  )
}
