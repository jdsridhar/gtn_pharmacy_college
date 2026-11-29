import PageBanner from '../components/PageBanner'
import EventsSection from '../components/EventsSection'
import { Users, Trophy, Sparkles, Award } from 'lucide-react'

export function StudentClubsPage() {
  const clubs = [
    { name: 'Pharma Innovation & Research Club', desc: 'Encouraging student-led formulation ideas, poster presentations, and scientific seminars.' },
    { name: 'National Service Scheme (NSS)', desc: 'Community health awareness camps, blood donation drives, and rural outreach.' },
    { name: 'Red Ribbon & Health Club', desc: 'Promoting public health, rational drug use, and preventive healthcare education.' },
    { name: 'Cultural & Literary Association', desc: 'Debates, quiz competitions, fine arts, and annual cultural fests.' },
  ]

  return (
    <div>
      <PageBanner
        category="Campus Life"
        title="Student Clubs"
        subtitle="Holistic personality development through co-curricular, cultural, and community service clubs."
      />
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-2 gap-6">
          {clubs.map((c) => (
            <div key={c.name} className="p-6 rounded-2xl border border-gray-100 bg-[#CBE0B9]">
              <Users size={28} style={{ color: '#567A5A' }} className="mb-3" />
              <h3 className="text-xl font-bold mb-2" style={{ color: '#27442B' }}>{c.name}</h3>
              <p className="text-gray-600 text-sm leading-relaxed">{c.desc}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  )
}

export function SportsPage() {
  return (
    <div>
      <PageBanner
        category="Campus Life"
        title="Sports"
        subtitle="Exemplifying 'A sound mind resides in a sound body' across expansive playgrounds and indoor courts."
        bgImage="https://www.gtnartscollege.ac.in/images/news/newssport.jpg"
      />
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-5">
            <Trophy size={40} style={{ color: '#567A5A' }} />
            <h2 className="text-3xl font-bold" style={{ fontFamily: 'Georgia, serif', color: '#27442B' }}>
              Athletics &amp; Sports Facilities
            </h2>
            <p className="text-gray-600 leading-relaxed">
              Students at GTN College of Pharmacy have access to the extensive sports infrastructure of the
              G.T.N. Group campus, including cricket, football, volleyball, basketball, badminton, athletics
              tracks, and indoor games.
            </p>
          </div>
          <div className="rounded-2xl overflow-hidden shadow-xl h-80">
            <img
              src="https://www.gtnartscollege.ac.in/images/news/newssport.jpg"
              alt="GTN Sports"
              className="w-full h-full object-cover"
              onError={(e) => { e.currentTarget.src = '/images/image_10.webp' }}
            />
          </div>
        </div>
      </section>
    </div>
  )
}

export function EventsPage() {
  return (
    <div>
      <PageBanner
        category="Campus Life"
        title="Events"
        subtitle="Orientation, World Pharmacist Day, seminars, workshops, and academic celebrations."
      />
      <EventsSection />
    </div>
  )
}

export function AchievementsPage() {
  const milestones = [
    { title: '60+ Years of Trust Legacy', desc: 'Established in 1963–64 by G.T. Narayanaswamy Naidu Charitable Trust.' },
    { title: 'NAAC A++ Group Heritage', desc: 'Flagship sister institution G.T.N. Arts College accredited with NAAC A++ Grade.' },
    { title: 'Multi-Disciplinary Healthcare Hub', desc: 'Nursing, Naturopathy & Yogic Science, Paramedical, and now Pharmacy under one roof.' },
    { title: 'Inaugural Batch 2026–27', desc: 'Launching B.Pharm (100 seats) and D.Pharm (60 seats) with PCI approval norms.' },
  ]

  return (
    <div>
      <PageBanner
        category="Campus Life"
        title="Achievements"
        subtitle="Standing tall on the proven legacy of the G.T.N. Group of Institutions."
      />
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-2 gap-6">
          {milestones.map((m) => (
            <div key={m.title} className="p-6 rounded-2xl bg-[#9EBC82] flex items-start gap-4">
              <Award size={28} style={{ color: '#567A5A' }} className="flex-shrink-0" />
              <div>
                <h3 className="font-bold text-lg mb-1" style={{ color: '#27442B' }}>{m.title}</h3>
                <p className="text-gray-600 text-sm">{m.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  )
}
