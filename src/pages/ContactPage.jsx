import { useState } from 'react'
import PageBanner from '../components/PageBanner'
import { MapPin, Phone, Mail, Send, CheckCircle2, ExternalLink } from 'lucide-react'

export default function ContactPage() {
  const [submitted, setSubmitted] = useState(false)
  const [submittedCourse, setSubmittedCourse] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [form, setForm] = useState({ name: '', email: '', phone: '', course: 'B.Pharm (100 Seats)', message: '' })

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)
    setError('')
    try {
      const webhookUrl = import.meta.env.VITE_ENQUIRY_WEBHOOK_URL?.trim()
      const apiBase = import.meta.env.VITE_API_URL || ''

      if (webhookUrl) {
        const res = await fetch(webhookUrl, {
          method: 'POST',
          headers: { 'Content-Type': 'text/plain;charset=utf-8' },
          body: JSON.stringify({
            ...form,
            submittedAt: new Date().toLocaleString('en-IN', { timeZone: 'Asia/Kolkata' }),
          }),
        })
        const data = await res.json().catch(() => null)
        if (!res.ok || (data && data.ok === false)) {
          throw new Error(data?.error || 'Failed to send enquiry. Please try again.')
        }
      } else {
        const res = await fetch(`${apiBase}/api/enquiry`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(form),
        })
        const data = await res.json().catch(() => null)
        if (!res.ok || !data?.ok) {
          throw new Error(data?.error || 'Enquiry service is unavailable. Please call our admission helpline.')
        }
      }

      setSubmittedCourse(form.course)
      setSubmitted(true)
      setForm({ name: '', email: '', phone: '', course: 'B.Pharm (100 Seats)', message: '' })
    } catch (err) {
      setError(err.message || 'Unable to send enquiry right now. Please call our admission helpline.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div>
      <PageBanner
        title="Contact Us"
        subtitle="Get in touch with GTN College of Pharmacy, Dindigul for admissions, academics, and campus visits."
      />
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Contact Details */}
          <div className="space-y-8">
            <div>
              <h2 className="text-3xl font-bold mb-4" style={{ fontFamily: 'Georgia, serif', color: '#27442B' }}>
                GTN College of Pharmacy
              </h2>
              <p className="text-gray-600 leading-relaxed">
                An Institution of G.T. Narayanaswamy Naidu Charitable Trust (G.T.N. Group of Institutions).
                Welcoming our inaugural batch for B.Pharm and D.Pharm.
              </p>
            </div>
            <div className="space-y-4">
              <div className="flex items-start gap-4 p-4 rounded-xl bg-[#CBE0B9]">
                <MapPin size={24} style={{ color: '#567A5A' }} className="flex-shrink-0 mt-1" />
                <div>
                  <h4 className="font-bold text-sm" style={{ color: '#27442B' }}>Campus Address</h4>
                  <p className="text-gray-600 text-sm">Old Karur Road, G.T.N. Nagar, Dindigul – 624 005, Tamil Nadu.</p>
                </div>
              </div>
              <div className="flex items-start gap-4 p-4 rounded-xl bg-[#CBE0B9]">
                <Phone size={24} style={{ color: '#567A5A' }} className="flex-shrink-0 mt-1" />
                <div>
                  <h4 className="font-bold text-sm" style={{ color: '#27442B' }}>Admissions Helplines</h4>
                  <p className="text-gray-600 text-sm">+91 7904459991 | +91 8870208723 | +91 7449033313</p>
                </div>
              </div>
              <div className="flex items-start gap-4 p-4 rounded-xl bg-[#CBE0B9]">
                <Mail size={24} style={{ color: '#567A5A' }} className="flex-shrink-0 mt-1" />
                <div>
                  <h4 className="font-bold text-sm" style={{ color: '#27442B' }}>Email</h4>
                  <p className="text-gray-600 text-sm">gtnpharmacy2024@gmail.com</p>
                </div>
              </div>
            </div>
          </div>

          {/* Enquiry Form */}
          <div className="p-8 rounded-2xl bg-[#9EBC82] border border-gray-200">
            {submitted ? (
              <div className="text-center py-12 space-y-4">
                <CheckCircle2 size={48} className="mx-auto text-green-600" />
                <h3 className="text-2xl font-bold" style={{ color: '#27442B' }}>Thank You!</h3>
                <p className="text-gray-600 text-sm">
                  Your enquiry for <strong>{submittedCourse}</strong> has been received. Our admissions team will contact you shortly.
                </p>
                <button
                  onClick={() => setSubmitted(false)}
                  className="px-6 py-2 rounded-lg text-sm font-semibold text-white"
                  style={{ backgroundColor: '#27442B' }}
                >
                  Send Another Enquiry
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <h3 className="text-2xl font-bold mb-2" style={{ color: '#27442B', fontFamily: 'Georgia, serif' }}>
                  Admission &amp; General Enquiry
                </h3>
                <input
                  type="text"
                  required
                  placeholder="Full Name"
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  className="w-full px-4 py-3 rounded-lg border border-gray-200 bg-white text-sm focus:outline-none focus:border-[#27442B]"
                />
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <input
                    type="email"
                    required
                    placeholder="Email Address"
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    className="w-full px-4 py-3 rounded-lg border border-gray-200 bg-white text-sm focus:outline-none focus:border-[#27442B]"
                  />
                  <input
                    type="tel"
                    required
                    placeholder="Phone Number"
                    value={form.phone}
                    onChange={(e) => setForm({ ...form, phone: e.target.value })}
                    className="w-full px-4 py-3 rounded-lg border border-gray-200 bg-white text-sm focus:outline-none focus:border-[#27442B]"
                  />
                </div>
                <select
                  value={form.course}
                  onChange={(e) => setForm({ ...form, course: e.target.value })}
                  className="w-full px-4 py-3 rounded-lg border border-gray-200 bg-white text-sm focus:outline-none focus:border-[#27442B]"
                >
                  <option>B.Pharm (100 Seats)</option>
                  <option>D.Pharm (60 Seats)</option>
                  <option>General / Campus Visit</option>
                </select>
                <textarea
                  rows="4"
                  placeholder="Your Message"
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  className="w-full px-4 py-3 rounded-lg border border-gray-200 bg-white text-sm focus:outline-none focus:border-[#27442B]"
                />
                {error && (
                  <p className="text-sm text-red-700 bg-red-50 border border-red-200 rounded-lg px-4 py-2">
                    {error}
                  </p>
                )}
                <button
                  type="submit"
                  disabled={loading}
                  className="w-full py-3 rounded-lg font-semibold text-sm text-white flex items-center justify-center gap-2 hover:opacity-95 transition-opacity disabled:opacity-60"
                  style={{ backgroundColor: '#27442B' }}
                >
                  <Send size={16} />
                  {loading ? 'Sending Enquiry...' : 'Submit Enquiry'}
                </button>
              </form>
            )}
          </div>
        </div>
      </section>

      {/* Google Map */}
      <section className="pb-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 mb-5">
            <div>
              <h3 className="text-2xl font-bold" style={{ fontFamily: 'Georgia, serif', color: '#27442B' }}>
                Find Us on Google Maps
              </h3>
              <p className="text-sm text-gray-600">
                GTN College of Pharmacy, Old Karur Road, G.T.N. Nagar, Dindigul – 624 005, Tamil Nadu.
              </p>
            </div>
            <a
              href="https://www.google.com/maps/search/?api=1&query=GTN+College+of+Pharmacy,+Old+Karur+Road,+G.T.N.+Nagar,+Dindigul,+Tamil+Nadu+624005"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-semibold text-white self-start sm:self-auto hover:opacity-95 transition-opacity"
              style={{ backgroundColor: '#27442B' }}
            >
              <ExternalLink size={16} />
              Open in Google Maps
            </a>
          </div>
          <div className="rounded-2xl overflow-hidden border border-[#CBE0B9] shadow-sm bg-[#f9fafb]">
            <iframe
              title="GTN College of Pharmacy Location Map"
              src="https://www.google.com/maps?q=GTN+College+of+Pharmacy,+Old+Karur+Road,+G.T.N.+Nagar,+Dindigul,+Tamil+Nadu+624005&output=embed"
              className="w-full h-[380px] sm:h-[440px] border-0"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
            />
          </div>
        </div>
      </section>
    </div>
  )
}
