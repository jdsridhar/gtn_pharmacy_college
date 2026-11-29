import PageBanner from '../components/PageBanner'
import { Microscope, Library, Home, MapPin, ShieldCheck, Wifi, Bus } from 'lucide-react'

export function LaboratoryPage() {
  const labs = [
    { name: 'Pharmaceutics & Machine Room', desc: 'Equipped with tablet compression machines, dissolution apparatus, and formulation equipment.' },
    { name: 'Pharmaceutical Chemistry & Analysis Lab', desc: 'Modern analytical instruments, UV-Vis spectrophotometers, titrimetric and synthesis benches.' },
    { name: 'Pharmacology & Anatomy Lab', desc: 'Models, specimens, simulation software, and physiological monitoring instruments.' },
    { name: 'Pharmacognosy & Phytochemistry Lab', desc: 'Microscopes, Soxhlet extraction units, and crude drug museum specimens.' },
    { name: 'Pharmaceutical Microbiology & Biotechnology Lab', desc: 'Aseptic laminar airflow cabinets, autoclaves, and incubators.' },
    { name: 'Computer & Language Lab', desc: 'High-speed internet workstations for drug design software and communication training.' },
  ]

  return (
    <div>
      <PageBanner
        category="Infrastructure"
        title="Laboratory"
        subtitle="PCI-compliant, well-equipped pharmaceutical laboratories for hands-on scientific training."
        bgImage="https://images.unsplash.com/photo-1532094349884-543bc11b234d?auto=format&fit=crop&w=1400&q=80"
      />
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {labs.map((lab) => (
              <div key={lab.name} className="p-6 rounded-2xl border border-gray-100 bg-[#CBE0B9] hover:shadow-md transition-shadow">
                <Microscope size={28} style={{ color: '#567A5A' }} className="mb-4" />
                <h3 className="text-lg font-bold mb-2" style={{ color: '#27442B' }}>{lab.name}</h3>
                <p className="text-gray-600 text-sm leading-relaxed">{lab.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}

export function LibraryPage() {
  return (
    <div>
      <PageBanner
        category="Infrastructure"
        title="Library"
        subtitle="Central Library & Digital Information Centre supporting pharmacy education and research."
        bgImage="https://images.unsplash.com/photo-1764173039323-04d1b1d85364?auto=format&fit=crop&w=1400&q=80"
      />
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-5">
            <Library size={40} style={{ color: '#567A5A' }} />
            <h2 className="text-3xl font-bold" style={{ fontFamily: 'Georgia, serif', color: '#27442B' }}>
              Central Pharmacy Library
            </h2>
            <p className="text-gray-600 leading-relaxed">
              Our spacious Central Library houses standard pharmacy textbooks, Indian &amp; British Pharmacopoeias,
              national and international pharmaceutical journals, reference volumes, and digital e-resources
              accessible to all B.Pharm and D.Pharm students.
            </p>
            <ul className="space-y-2 text-sm text-gray-700 list-disc pl-5">
              <li>Quiet Reading Hall with comfortable seating capacity</li>
              <li>Digital Library access to DELNET, NDL, and e-journals</li>
              <li>Book Bank facility and reprographic services</li>
            </ul>
          </div>
          <div className="rounded-2xl overflow-hidden shadow-xl h-80">
            <img
              src="https://images.unsplash.com/photo-1764173039323-04d1b1d85364?auto=format&fit=crop&w=1400&q=80"
              alt="GTN Central Library"
              className="w-full h-full object-cover"
              onError={(e) => { e.currentTarget.src = '/images/image_1.webp' }}
            />
          </div>
        </div>
      </section>
    </div>
  )
}

export function HostelPage() {
  return (
    <div>
      <PageBanner
        category="Infrastructure"
        title="Hostel"
        subtitle="Safe, hygienic, and comfortable residential facilities for boys and girls."
        bgImage="https://gtnnursingcollege.ac.in/assets/img/banner/hostel.jpg"
      />
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="rounded-2xl overflow-hidden shadow-xl h-80">
            <img
              src="https://gtnnursingcollege.ac.in/assets/img/banner/hostel.jpg"
              alt="GTN Hostel"
              className="w-full h-full object-cover"
              onError={(e) => { e.currentTarget.src = '/images/image_14.webp' }}
            />
          </div>
          <div className="space-y-5">
            <Home size={40} style={{ color: '#567A5A' }} />
            <h2 className="text-3xl font-bold" style={{ fontFamily: 'Georgia, serif', color: '#27442B' }}>
              Residential Facilities
            </h2>
            <p className="text-gray-600 leading-relaxed">
              Separate, well-maintained hostels for men and women are available within the serene GTN campus,
              ensuring a home-away-from-home atmosphere conducive to focused academic study.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="flex items-center gap-3 p-3 rounded-xl bg-[#CBE0B9]">
                <ShieldCheck size={20} style={{ color: '#27442B' }} />
                <span className="text-sm font-medium text-gray-700">24/7 Security &amp; Wardens</span>
              </div>
              <div className="flex items-center gap-3 p-3 rounded-xl bg-[#CBE0B9]">
                <Wifi size={20} style={{ color: '#27442B' }} />
                <span className="text-sm font-medium text-gray-700">Wi-Fi &amp; Study Halls</span>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

export function CampusPage() {
  return (
    <div>
      <PageBanner
        category="Infrastructure"
        title="Campus"
        subtitle="Evergreen campus at Old Karur Road, G.T.N. Nagar, Dindigul – 624 005."
        bgImage="https://www.gtnartscollege.ac.in/images/campus/01.jpg"
      />
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="rounded-2xl overflow-hidden shadow-md h-64">
              <img
                src="https://www.gtnartscollege.ac.in/images/campus/01.jpg"
                alt="GTN Campus"
                className="w-full h-full object-cover"
                onError={(e) => { e.currentTarget.src = '/images/image_2.webp' }}
              />
            </div>
            <div className="rounded-2xl overflow-hidden shadow-md h-64">
              <img
                src="https://gtnlawcollege.ac.in/assets/images/infrastructure/class-room.jpg"
                alt="Smart Classroom"
                className="w-full h-full object-cover"
                onError={(e) => { e.currentTarget.src = '/images/image_11.webp' }}
              />
            </div>
            <div className="rounded-2xl overflow-hidden shadow-md h-64">
              <img
                src="https://gtnlawcollege.ac.in/assets/images/infrastructure/transport.jpg"
                alt="College Transport"
                className="w-full h-full object-cover"
                onError={(e) => { e.currentTarget.src = '/images/image_7.webp' }}
              />
            </div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="p-6 rounded-2xl bg-[#9EBC82] flex items-start gap-4">
              <MapPin size={28} style={{ color: '#567A5A' }} className="flex-shrink-0" />
              <div>
                <h3 className="font-bold text-lg mb-1" style={{ color: '#27442B' }}>Green &amp; Serene Environment</h3>
                <p className="text-sm text-gray-600">Located along Old Karur Road, Dindigul, offering an eco-friendly atmosphere ideal for higher education.</p>
              </div>
            </div>
            <div className="p-6 rounded-2xl bg-[#9EBC82] flex items-start gap-4">
              <Bus size={28} style={{ color: '#567A5A' }} className="flex-shrink-0" />
              <div>
                <h3 className="font-bold text-lg mb-1" style={{ color: '#27442B' }}>Transport Connectivity</h3>
                <p className="text-sm text-gray-600">Fleet of college buses connecting Dindigul and surrounding towns safely to the campus.</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
