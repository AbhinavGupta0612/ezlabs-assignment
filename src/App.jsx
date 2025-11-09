import React from 'react'
import Header from './components/Header'
import Hero from './components/Hero'
import ContactForm from './components/ContactForm'
import Footer from './components/Footer'

export default function App() {
  return (
    <div className="font-sans text-gray-900 min-h-screen flex flex-col">
      <Header />
      <main className="flex-grow">
        <Hero />
        <ContactForm />
      </main>
      <Footer />
    </div>
  )
}
