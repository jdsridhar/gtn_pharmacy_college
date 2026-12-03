import { Link } from 'react-router-dom'
import { MapPin, Mail, Phone, Facebook, Instagram } from 'lucide-react'

const aboutLinks = [
  { label: 'About Us', to: '/about/about-us' },
  { label: 'Our Trust', to: '/about/our-trust' },
  { label: 'Leadership', to: '/about/leadership' },
  { label: 'Committees', to: '/committees' },
  { label: 'B.Pharm (100 Seats)', to: '/academics/bpharm' },
  { label: 'D.Pharm (60 Seats)', to: '/academics/dpharm' },
]

const quickLinks = [
  { label: 'GTN Group Admissions', href: 'https://gtngroupofinstitutions.in/', external: true },
  { label: 'GTN Arts College', href: 'https://www.gtnartscollege.ac.in/', external: true },
  { label: 'GTN Nursing College', href: 'https://gtnnursingcollege.ac.in/', external: true },
  { label: 'GTN Law College', href: 'https://gtnlawcollege.ac.in/', external: true },
  { label: 'GTN BNYS College', href: 'https://www.gtnbnyscollege.ac.in/', external: true },
  { label: 'GTN Engineering College', href: 'https://gtncollegeoftechnology.ac.in/', external: true },
  { label: 'GTN Allied Health Sciences', href: 'https://gtngroupofinstitutions.in/', external: true },
  { label: 'Campus Infrastructure', to: '/infrastructure/campus' },
]

export default function Footer() {
  return (
    <footer id="contact" style={{ backgroundColor: '#192D1C' }} className="text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand column */}
          <div className="lg:col-span-1 flex flex-col gap-5">
            <div className="flex items-center gap-3">
              <div className="w-14 h-14 rounded-xl bg-white p-1 flex items-center justify-center flex-shrink-0 shadow-md">
                <img
                  src="/images/gtn_logo.jpg"
                  alt="G.T.N. College of Pharmacy Logo"
                  className="w-full h-full object-contain"
                />
              </div>
              <div>
                <h3 className="font-bold text-lg leading-tight">GTN College of Pharmacy</h3>
                <p className="text-xs text-white/60">Inaugural Batch</p>
              </div>
            </div>
            <p className="text-white/60 text-sm">
              Approved by Pharmacy Council of India (PCI) &amp; Affiliated to The Tamil Nadu Dr. M.G.R. Medical University, Chennai.
            </p>
            <div className="flex gap-3">
              <a
                href="https://www.facebook.com/GTNcollege/"
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-full bg-white/10 hover:bg-[#567A5A] flex items-center justify-center transition-colors"
                aria-label="Facebook"
              >
                <Facebook size={16} />
              </a>
              <a
                href="https://www.instagram.com/gtngroupofinstitutions/profilecard"
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-full bg-white/10 hover:bg-[#567A5A] flex items-center justify-center transition-colors"
                aria-label="Instagram"
              >
                <Instagram size={16} />
              </a>
            </div>
          </div>

          {/* About column */}
          <div>
            <h4 className="font-semibold text-sm uppercase tracking-widest mb-5" style={{ color: '#567A5A' }}>
              About
            </h4>
            <ul className="flex flex-col gap-3">
              {aboutLinks.map((link) => (
                <li key={link.label}>
                  <Link
                    to={link.to}
                    className="text-white/70 hover:text-white text-sm transition-colors hover:translate-x-1 inline-block"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Quick Links column */}
          <div>
            <h4 className="font-semibold text-sm uppercase tracking-widest mb-5" style={{ color: '#567A5A' }}>
              GTN Group &amp; Links
            </h4>
            <ul className="flex flex-col gap-3">
              {quickLinks.map((link) => (
                <li key={link.label}>
                  {link.to ? (
                    <Link
                      to={link.to}
                      className="text-white/70 hover:text-white text-sm transition-colors hover:translate-x-1 inline-block"
                    >
                      {link.label}
                    </Link>
                  ) : (
                    <a
                      href={link.href}
                      target={link.external ? '_blank' : undefined}
                      rel={link.external ? 'noopener noreferrer' : undefined}
                      className="text-white/70 hover:text-white text-sm transition-colors hover:translate-x-1 inline-block"
                    >
                      {link.label}
                    </a>
                  )}
                </li>
              ))}
            </ul>
          </div>

          {/* Contact column */}
          <div>
            <h4 className="font-semibold text-sm uppercase tracking-widest mb-5" style={{ color: '#567A5A' }}>
              Contact Us
            </h4>
            <ul className="flex flex-col gap-4">
              <li className="flex gap-3">
                <MapPin size={16} className="flex-shrink-0 mt-0.5" style={{ color: '#567A5A' }} />
                <span className="text-white/70 text-sm leading-relaxed">
                  Old Karur Road, G.T.N. Nagar, Dindigul – 624 005, Tamil Nadu.
                </span>
              </li>
              <li className="flex gap-3 items-center">
                <Phone size={16} className="flex-shrink-0" style={{ color: '#567A5A' }} />
                <div className="flex flex-col text-sm">
                  <a href="tel:+917904459991" className="text-white/70 hover:text-white transition-colors">
                    +91 7904459991
                  </a>
                  <a href="tel:+918870208723" className="text-white/70 hover:text-white transition-colors">
                    +91 8870208723
                  </a>
                  <a href="tel:+917449033313" className="text-white/70 hover:text-white transition-colors">
                    +91 7449033313
                  </a>
                </div>
              </li>
              <li className="flex gap-3 items-center">
                <Mail size={16} className="flex-shrink-0" style={{ color: '#567A5A' }} />
                <a
                  href="mailto:gtnpharmacy2024@gmail.com"
                  className="text-white/70 hover:text-white text-sm transition-colors"
                >
                  gtnpharmacy2024@gmail.com
                </a>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Copyright bar */}
      <div style={{ backgroundColor: '#101E12' }} className="py-4">
        <div className="max-w-7xl mx-auto px-4 text-center text-white/50 text-sm">
          © 2026 GTN College of Pharmacy. An Institution of G.T. Narayanaswamy Naidu Charitable Trust (G.T.N. Group of Institutions).
        </div>
      </div>
    </footer>
  )
}
