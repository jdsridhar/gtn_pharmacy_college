import { Link } from 'react-router-dom'
import { GraduationCap, BookOpen, ArrowRight, Users, Award } from 'lucide-react'

const programmes = [
  {
    degree: 'B.Pharm',
    name: 'Bachelor of Pharmacy',
    duration: '4 Years',
    seats: '100 Seats',
    intake: '1st Batch',
    description:
      'A comprehensive undergraduate program covering pharmaceutical sciences, drug formulation, pharmacology, and clinical pharmacy. Approved by PCI and affiliated to The Tamil Nadu Dr. M.G.R. Medical University.',
    highlights: ['PCI Approved', 'Affiliated to TNMGRMU', '100 Intake Seats'],
    color: '#27442B',
    icon: GraduationCap,
    badge: 'UG Programme',
    to: '/academics/bpharm',
  },
  {
    degree: 'D.Pharm',
    name: 'Diploma in Pharmacy',
    duration: '2 Years',
    seats: '60 Seats',
    intake: '1st Batch',
    description:
      'A diploma-level pharmacy program designed to train students in pharmacy practice, drug dispensing, and community health. Approved by PCI and the State Pharmacy Council of Tamil Nadu.',
    highlights: ['PCI Approved', 'State Pharmacy Council', '60 Intake Seats'],
    color: '#1E3622',
    icon: BookOpen,
    badge: 'Diploma Programme',
    to: '/academics/dpharm',
  },
]

export default function ProgrammesSection() {
  return (
    <section id="courses" className="py-20" style={{ backgroundColor: '#9EBC82' }}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Heading */}
        <div className="text-center mb-14">
          <span
            className="inline-block text-xs font-bold tracking-widest uppercase px-3 py-1 rounded-full mb-4"
            style={{ backgroundColor: '#9EBC82', color: '#27442B' }}
          >
            Our Programmes
          </span>
          <h2
            className="text-3xl sm:text-4xl font-bold mb-4"
            style={{ fontFamily: 'Georgia, serif', color: '#27442B' }}
          >
            Academic Programmes
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto text-base leading-relaxed">
            GTN College of Pharmacy proudly launches its <strong>first batch</strong> with
            two PCI-approved programmes. Begin your pharmacy career with us.
          </p>
        </div>

        {/* First batch banner */}
        <div
          className="rounded-2xl p-5 mb-10 flex flex-col sm:flex-row items-center gap-4 text-white text-center sm:text-left"
          style={{ backgroundColor: '#567A5A' }}
        >
          <Award size={40} className="flex-shrink-0 text-white" />
          <div>
            <p className="font-bold text-lg text-white">🎉 Admissions Open — First Batch!</p>
            <p className="text-white/90 text-sm">
              GTN College of Pharmacy is accepting applications for B.Pharm (100 seats) and D.Pharm (60 seats). Be part of our founding batch!
            </p>
          </div>
          <a
            href="#"
            className="flex-shrink-0 px-5 py-2 rounded font-semibold text-sm bg-[#27442B] text-white hover:bg-[#192D1C] transition-colors"
          >
            Apply Now →
          </a>
        </div>

        {/* Programme cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {programmes.map((prog) => {
            const Icon = prog.icon
            return (
              <div
                key={prog.degree}
                className="bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-1 group border border-gray-100"
              >
                {/* Header */}
                <div className="p-8 text-white relative overflow-hidden" style={{ backgroundColor: prog.color }}>
                  <div className="absolute top-0 right-0 w-32 h-32 rounded-full opacity-10 bg-white -translate-y-8 translate-x-8" />
                  <div className="flex items-start justify-between relative z-10">
                    <div>
                      <span className="text-xs font-semibold uppercase tracking-widest bg-white/20 px-2 py-0.5 rounded mb-3 inline-block">
                        {prog.badge}
                      </span>
                      <div className="text-5xl font-bold mb-1" style={{ fontFamily: 'Georgia, serif' }}>
                        {prog.degree}
                      </div>
                      <div className="text-sm opacity-80 font-medium">{prog.name}</div>
                    </div>
                    <Icon size={48} className="opacity-30 flex-shrink-0" />
                  </div>
                  {/* Seats + Duration chips */}
                  <div className="flex flex-wrap gap-2 mt-5 relative z-10">
                    <span className="bg-white/20 text-white text-xs font-semibold px-3 py-1 rounded-full flex items-center gap-1">
                      <Users size={12} /> {prog.seats}
                    </span>
                    <span className="bg-white/20 text-white text-xs font-semibold px-3 py-1 rounded-full">
                      ⏱ {prog.duration}
                    </span>
                    <span className="text-xs font-semibold px-3 py-1 rounded-full" style={{ backgroundColor: '#567A5A', color: '#ffffff' }}>
                      🎓 {prog.intake}
                    </span>
                  </div>
                </div>

                {/* Body */}
                <div className="p-6">
                  <p className="text-gray-500 text-sm leading-relaxed mb-5">{prog.description}</p>
                  <ul className="flex flex-col gap-2 mb-6">
                    {prog.highlights.map((h) => (
                      <li key={h} className="flex items-center gap-2 text-sm text-gray-700">
                        <span className="w-2 h-2 rounded-full flex-shrink-0" style={{ backgroundColor: '#567A5A' }} />
                        {h}
                      </li>
                    ))}
                  </ul>
                  <Link
                    to={prog.to}
                    className="inline-flex items-center gap-2 text-sm font-semibold transition-colors group-hover:gap-3"
                    style={{ color: prog.color }}
                  >
                    Learn More <ArrowRight size={16} />
                  </Link>
                </div>
              </div>
            )
          })}
        </div>

        {/* Note */}
        <p className="text-center text-xs font-medium mt-8" style={{ color: '#27442B' }}>
          * Additional programmes (M.Pharm, Pharm.D, Ph.D) will be introduced in future batches as per regulatory approvals.
        </p>
      </div>
    </section>
  )
}
