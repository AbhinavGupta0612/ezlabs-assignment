import React, { useState } from 'react'

const API_URL = 'https://vernanbackend.ezlab.in/api/contact-us/'

export default function ContactForm() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '', // user types only 10 digits here
    message: '',
  })

  const [errors, setErrors] = useState({})
  const [loading, setLoading] = useState(false)
  const [success, setSuccess] = useState(false)
  const [serverError, setServerError] = useState('')

  function validate() {
    const e = {}
    if (!formData.name.trim()) e.name = 'Name is required'
    if (!formData.email.trim()) e.email = 'Email is required'
    else if (!/^\S+@\S+\.\S+$/.test(formData.email)) e.email = 'Enter a valid email'

    if (!formData.phone.trim()) e.phone = 'Phone is required'
    else if (!/^\d{10}$/.test(formData.phone)) e.phone = 'Enter a valid 10-digit phone number'

    if (!formData.message.trim()) e.message = 'Message is required'
    setErrors(e)
    return Object.keys(e).length === 0
  }

  // keep only digits and limit to 10 characters
  function handlePhoneChange(value) {
    const digits = value.replace(/\D/g, '').slice(0, 10)
    setFormData((s) => ({ ...s, phone: digits }))
  }

  async function handleSubmit(ev) {
    ev.preventDefault()
    setServerError('')
    setSuccess(false)

    if (!validate()) return

    setLoading(true)
    try {
      const payload = {
        name: formData.name.trim(),
        email: formData.email.trim(),
        phone: `+91${formData.phone}`, // send with +91 prefix
        message: formData.message.trim(),
      }

      const res = await fetch(API_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      })

      if (res.ok) {
        setSuccess(true) // show "Form Submitted" below
        setFormData({ name: '', email: '', phone: '', message: '' })
        setErrors({})
      } else {
        const text = await res.text()
        setServerError(`Server responded with status ${res.status}: ${text}`)
      }
    } catch (err) {
      setServerError('Network error: ' + err.message)
    } finally {
      setLoading(false)
    }
  }

  return (
    <section className="bg-white/5 p-6 rounded-md shadow-sm">
      <h3 className="text-2xl font-semibold mb-4">Get in touch</h3>

      <form onSubmit={handleSubmit} noValidate>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <label className="block">
            <span className="text-sm font-medium">Name</span>
            <input
              className="mt-1 block w-full rounded-md border border-gray-700 bg-transparent px-3 py-2 focus:outline-none focus:ring-2 focus:ring-green-300"
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              type="text"
              name="name"
              placeholder="Your name"
            />
            {errors.name && <p className="text-sm text-red-300 mt-1">{errors.name}</p>}
          </label>

          <label className="block">
            <span className="text-sm font-medium">Email</span>
            <input
              className="mt-1 block w-full rounded-md border border-gray-700 bg-transparent px-3 py-2 focus:outline-none focus:ring-2 focus:ring-green-300"
              value={formData.email}
              onChange={(e) => setFormData({ ...formData, email: e.target.value })}
              type="email"
              name="email"
              placeholder="you@example.com"
            />
            {errors.email && <p className="text-sm text-red-300 mt-1">{errors.email}</p>}
          </label>
        </div>

        <div className="mt-4">
          <label className="block">
            <span className="text-sm font-medium">Phone</span>
            <div className="mt-1 flex rounded-md overflow-hidden border border-gray-700">
              <span className="inline-flex items-center px-3 bg-gray-800 text-sm select-none">+91</span>
              <input
                inputMode="numeric"
                pattern="\d*"
                className="flex-1 block w-full rounded-none bg-transparent px-3 py-2 focus:outline-none focus:ring-2 focus:ring-green-300"
                value={formData.phone}
                onChange={(e) => handlePhoneChange(e.target.value)}
                type="text"
                name="phone"
                placeholder="Enter 10-digit mobile number"
                maxLength={10}
              />
            </div>
            {errors.phone && <p className="text-sm text-red-300 mt-1">{errors.phone}</p>}
            <p className="text-xs text-gray-400 mt-1">Only digits allowed. Do not include country code — <span className="font-medium">+91</span> will be added automatically.</p>
          </label>
        </div>

        <div className="mt-4">
          <label className="block">
            <span className="text-sm font-medium">Message</span>
            <textarea
              className="mt-1 block w-full rounded-md border border-gray-700 bg-transparent px-3 py-2 focus:outline-none focus:ring-2 focus:ring-green-300"
              rows="5"
              value={formData.message}
              onChange={(e) => setFormData({ ...formData, message: e.target.value })}
              name="message"
              placeholder="Your message..."
            />
            {errors.message && <p className="text-sm text-red-300 mt-1">{errors.message}</p>}
          </label>
        </div>

        <div className="mt-5 flex items-center gap-3">
          <button
            type="submit"
            disabled={loading}
            className={`inline-flex items-center px-4 py-2 rounded-md font-medium ${
              loading ? 'opacity-60 cursor-not-allowed' : 'bg-gradient-to-r from-green-400 to-teal-400 text-gray-900'
            }`}
          >
            {loading ? 'Submitting...' : 'Submit'}
          </button>

          <button
            type="button"
            onClick={() => {
              setFormData({ name: '', email: '', phone: '', message: '' })
              setErrors({})
              setServerError('')
              setSuccess(false)
            }}
            className="px-4 py-2 rounded-md border border-gray-700"
          >
            Reset
          </button>
        </div>

        <div className="mt-4">
          {success && <p className="text-green-200">Form Submitted</p>}
          {serverError && <p className="text-red-300">{serverError}</p>}
        </div>
      </form>
    </section>
  )
}
