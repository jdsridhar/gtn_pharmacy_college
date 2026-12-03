import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Phone, CreditCard, Users, Menu, X, ChevronDown } from 'lucide-react'

const navItems = [
  {
    label: 'About',
    children: [
      { label: 'About Us', to: '/about/about-us' },
      { label: 'Our Trust', to: '/about/our-trust' },
      { label: 'Leadership', to: '/about/leadership' },
      { label: 'Principal', to: '/about/principal' },
      { label: 'Handbook & Calendar', to: '/about/handbook-calendar' },
    ],
  },
  {
    label: 'Academics',
    children: [
      { label: 'B.Pharm', to: '/academics/bpharm' },
      { label: 'D.Pharm', to: '/academics/dpharm' },
      { label: 'Curriculum', to: '/academics/curriculum' },
      { label: 'Examination', to: '/academics/examination' },
    ],
  },
  {
    label: 'Infrastructure',
    children: [
      { label: 'Laboratory', to: '/infrastructure/laboratory' },
      { label: 'Library', to: '/infrastructure/library' },
      { label: 'Hostel', to: '/infrastructure/hostel' },
      { label: 'Campus', to: '/infrastructure/campus' },
    ],
  },
  {
    label: 'Campus Life',
    children: [
      { label: 'Student Clubs', to: '/campus-life/student-clubs' },
      { label: 'Sports', to: '/campus-life/sports' },
      { label: 'Events', to: '/campus-life/events' },
      { label: 'Achievements', to: '/campus-life/achievements' },
    ],
  },
  {
    label: 'Committees',
    children: [
      { label: 'All Committees', to: '/committees' },
      { label: 'Anti-Ragging Committee', to: '/committees/anti-ragging' },
      { label: 'Internal Complaints (ICC)', to: '/committees/internal-complaints' },
      { label: 'Grievance Redressal', to: '/committees/grievance-redressal' },
      { label: 'SC / ST Welfare', to: '/committees/sc-st-welfare' },
      { label: 'IQAC', to: '/committees/iqac' },
      { label: 'Ethics & Research', to: '/committees/ethics-research' },
    ],
  },
  {
    label: 'Admissions',
    children: [
      { label: 'How to Apply', to: '/admissions/how-to-apply' },
      { label: 'Fee Structure', to: '/admissions/fee-structure' },
      { label: 'Scholarships', to: '/admissions/scholarships' },
      { label: 'Contact Admissions', to: '/admissions/contact-admissions' },
    ],
  },
  {
    label: 'Contact',
    to: '/contact',
    children: [],
  },
]

export default function Header() {
  const [mobileOpen, setMobileOpen] = useState(false)
  const [openDropdown, setOpenDropdown] = useState(null)
  const [mobileExpanded, setMobileExpanded] = useState(null)

  return (
    <header className="sticky top-0 z-50 w-full shadow-md">
      {/* Top bar */}
      <div style={{ backgroundColor: '#27442B' }} className="text-white text-sm py-2">
        <div className="max-w-7xl mx-auto px-4 flex items-center justify-between flex-wrap gap-2">
          <div className="flex items-center gap-4">
            <a href="tel:+917904459991" className="flex items-center gap-1 hover:text-[#9EBC82] transition-colors">
              <Phone size={14} />
              <span>+91 7904459991</span>
            </a>
            <span className="hidden sm:inline text-white/40">|</span>
            <a href="tel:+918870208723" className="hidden sm:flex items-center gap-1 hover:text-[#9EBC82] transition-colors">
              <Phone size={14} />
              <span>+91 8870208723</span>
            </a>
            <span className="hidden md:inline text-white/40">|</span>
            <a href="tel:+917449033313" className="hidden md:flex items-center gap-1 hover:text-[#9EBC82] transition-colors">
              <Phone size={14} />
              <span>+91 7449033313</span>
            </a>
          </div>
          <div className="flex items-center gap-3 text-xs">
            <Link
              to="/student-fee-payment"
              className="flex items-center gap-1 bg-[#567A5A] hover:bg-[#385A3D] text-white font-semibold px-2 py-1 rounded transition-colors"
            >
              <CreditCard size={12} />
              <span>STUDENT FEE PAYMENT</span>
            </Link>
            <Link
              to="/about/our-trust"
              className="flex items-center gap-1 bg-white/10 hover:bg-white/20 px-2 py-1 rounded transition-colors"
            >
              <Users size={12} />
              <span>TRUST</span>
            </Link>
          </div>
        </div>
      </div>

      {/* Main nav */}
      <div className="bg-white border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 flex items-center justify-between h-16">
          {/* Logo / College Name */}
          <Link to="/" className="flex-shrink-0 flex items-center gap-3">
            <img
              src="/images/gtn_logo.jpg"
              alt="G.T.N. College of Pharmacy Logo"
              className="h-12 w-12 object-contain rounded-md"
            />
            <div className="hidden sm:block">
              <div className="font-bold text-base leading-tight" style={{ color: '#27442B' }}>GTN College of Pharmacy</div>
              <div className="text-xs text-gray-500">Estd. 2026</div>
            </div>
          </Link>

          {/* Desktop nav */}
          <nav className="hidden lg:flex items-center gap-1">
            {navItems.map((item) => (
              <div
                key={item.label}
                className="relative group"
                onMouseEnter={() => setOpenDropdown(item.label)}
                onMouseLeave={() => setOpenDropdown(null)}
              >
                {item.to ? (
                  <Link
                    to={item.to}
                    className="flex items-center gap-1 px-3 py-2 text-sm font-medium text-gray-700 hover:text-[#27442B] transition-colors rounded"
                  >
                    {item.label}
                  </Link>
                ) : (
                  <button
                    className="flex items-center gap-1 px-3 py-2 text-sm font-medium text-gray-700 hover:text-[#27442B] transition-colors rounded"
                  >
                    {item.label}
                    {item.children.length > 0 && <ChevronDown size={14} />}
                  </button>
                )}
                {item.children.length > 0 && openDropdown === item.label && (
                  <div className="absolute top-full left-0 pt-2 w-60 z-50">
                    <div className="bg-white border border-gray-100 rounded-md shadow-lg py-1">
                      {item.children.map((child) => (
                        <Link
                          key={child.label}
                          to={child.to}
                          onClick={() => setOpenDropdown(null)}
                          className="block px-4 py-2 text-sm text-gray-700 hover:bg-[#27442B] hover:text-white transition-colors"
                        >
                          {child.label}
                        </Link>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            ))}
          </nav>

          {/* Admissions CTA (desktop) */}
          <a
            href="https://gtngroupofinstitutions.in/"
            target="_blank"
            rel="noopener noreferrer"
            className="hidden lg:inline-flex items-center gap-1 px-4 py-2 rounded font-semibold text-sm transition-all hover:brightness-105"
            style={{ backgroundColor: '#567A5A', color: '#ffffff' }}
          >
            Apply Now
          </a>

          {/* Mobile hamburger */}
          <button
            className="lg:hidden p-2 rounded text-gray-700 hover:text-[#27442B]"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Toggle menu"
          >
            {mobileOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile drawer */}
      {mobileOpen && (
        <div className="lg:hidden bg-white border-t border-gray-100 shadow-lg max-h-screen overflow-y-auto">
          {navItems.map((item) => (
            <div key={item.label} className="border-b border-gray-100">
              {item.to ? (
                <Link
                  to={item.to}
                  className="block w-full px-4 py-3 text-sm font-medium text-gray-700 hover:bg-gray-50"
                  onClick={() => setMobileOpen(false)}
                >
                  {item.label}
                </Link>
              ) : (
                <>
                  <button
                    className="w-full flex items-center justify-between px-4 py-3 text-sm font-medium text-gray-700 hover:bg-gray-50"
                    onClick={() => setMobileExpanded(mobileExpanded === item.label ? null : item.label)}
                  >
                    {item.label}
                    {item.children.length > 0 && (
                      <ChevronDown
                        size={16}
                        className={`transition-transform ${mobileExpanded === item.label ? 'rotate-180' : ''}`}
                      />
                    )}
                  </button>
                  {item.children.length > 0 && mobileExpanded === item.label && (
                    <div className="bg-gray-50 pl-6">
                      {item.children.map((child) => (
                        <Link
                          key={child.label}
                          to={child.to}
                          className="block px-4 py-2 text-sm text-gray-600 hover:text-[#27442B]"
                          onClick={() => setMobileOpen(false)}
                        >
                          {child.label}
                        </Link>
                      ))}
                    </div>
                  )}
                </>
              )}
            </div>
          ))}
          <div className="p-4">
            <Link
              to="/admissions/how-to-apply"
              className="block w-full text-center py-3 rounded font-semibold text-sm"
              style={{ backgroundColor: '#567A5A', color: '#ffffff' }}
              onClick={() => setMobileOpen(false)}
            >
              Apply Now – Admissions Open
            </Link>
          </div>
        </div>
      )}
    </header>
  )
}
