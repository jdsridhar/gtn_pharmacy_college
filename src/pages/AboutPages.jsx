import PageBanner from '../components/PageBanner'
import LeadershipSection from '../components/LeadershipSection'
import { Award, CheckCircle2, Calendar, BookOpen, Users, Building2 } from 'lucide-react'

export function AboutUsPage() {
  return (
    <div>
      <PageBanner
        category="About"
        title="About Us"
        subtitle="GTN College of Pharmacy — Shaping skilled, ethical, and compassionate pharmacy professionals from Dindigul."
      />
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-16">
            <div>
              <h2 className="text-3xl font-bold mb-4" style={{ fontFamily: 'Georgia, serif', color: '#27442B' }}>
                A New Chapter in Pharmaceutical Education
              </h2>
              <p className="text-gray-600 leading-relaxed mb-4">
                GTN College of Pharmacy is established under the esteemed{' '}
                <strong>G.T. Narayanaswamy Naidu Charitable Trust</strong> (est. 1963), part of the{' '}
                <strong>G.T.N. Group of Institutions</strong> in Dindigul, Tamil Nadu.
              </p>
              <p className="text-gray-600 leading-relaxed mb-6">
                Launching our inaugural academic batch in <strong>2026–27</strong> with{' '}
                <strong>B.Pharm (100 seats)</strong> and <strong>D.Pharm (60 seats)</strong>, we combine
                over six decades of educational heritage with modern pharmaceutical laboratories, clinical
                hospital tie-ups, and dedicated faculty mentorship.
              </p>
              <div className="grid grid-cols-2 gap-4">
                <div className="p-4 rounded-xl bg-[#9EBC82]">
                  <div className="text-2xl font-bold" style={{ color: '#27442B' }}>100 Seats</div>
                  <div className="text-sm text-gray-600">B.Pharm (4 Years)</div>
                </div>
                <div className="p-4 rounded-xl bg-[#9EBC82]">
                  <div className="text-2xl font-bold" style={{ color: '#27442B' }}>60 Seats</div>
                  <div className="text-sm text-gray-600">D.Pharm (2 Years)</div>
                </div>
              </div>
            </div>
            <div className="rounded-2xl overflow-hidden shadow-xl h-96">
              <img
                src="https://www.gtnartscollege.ac.in/images/about/college-profile.jpg"
                alt="GTN College of Pharmacy"
                className="w-full h-full object-cover"
                onError={(e) => { e.currentTarget.src = '/images/image_8.webp' }}
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="p-8 rounded-2xl border border-gray-100 bg-[#CBE0B9]">
              <h3 className="text-xl font-bold mb-3" style={{ color: '#27442B', fontFamily: 'Georgia, serif' }}>
                Our Vision
              </h3>
              <p className="text-gray-600 leading-relaxed">
                To promote practical wisdom tempered with an erudite futuristic attitude, preparing competent,
                research-oriented, and ethical pharmacy professionals who contribute to healthcare excellence.
              </p>
            </div>
            <div className="p-8 rounded-2xl border border-gray-100 bg-[#CBE0B9]">
              <h3 className="text-xl font-bold mb-3" style={{ color: '#27442B', fontFamily: 'Georgia, serif' }}>
                Our Mission
              </h3>
              <p className="text-gray-600 leading-relaxed">
                To impart sound scientific principles, hands-on laboratory expertise, and patient-centered
                pharmaceutical care training through dedicated faculty mentorship and modern infrastructure.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

export function OurTrustPage() {
  const institutions = [
    'G.T.N. Arts College (Autonomous, NAAC A++) — Est. 1964',
    'G.T.N. College of Nursing — Est. 2019',
    'G.T.N. Medical College of Naturopathy & Yogic Science — Est. 2019',
    'G.T.N. Law College — Est. 2022',
    'G.T.N. College of Engineering & Technology',
    'G.T.N. College of Agriculture & Paramedical Sciences',
    'G.T.N. College of Pharmacy — Inaugural Batch 2026–27',
  ]

  return (
    <div>
      <PageBanner
        category="About"
        title="Our Trust"
        subtitle="G.T. Narayanaswamy Naidu Charitable Trust — Over six decades of philanthropic service in education."
      />
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="max-w-4xl">
            <h2 className="text-3xl font-bold mb-4" style={{ fontFamily: 'Georgia, serif', color: '#27442B' }}>
              Legacy Since 1963
            </h2>
            <p className="text-gray-600 leading-relaxed mb-4">
              G.T. Narayanaswamy Naidu Charitable Trust was formed in August 1963. The late G.T. Narayanaswamy
              Naidu, a stalwart industrialist and philanthropist, realized that in educational advancement alone
              lies the greatness of a nation. To give substance to his ardent dream, his public-spirited sons
              <strong> Mr. N. Soundarajan</strong>, <strong>Mr. S. Devaraj</strong>, and{' '}
              <strong>Mr. N. Vinothan</strong> established the Trust and founded G.T.N. Arts College in 1964.
            </p>
            <p className="text-gray-600 leading-relaxed">
              Today, the G.T.N. Group of Institutions stands as one of Tamil Nadu’s most respected educational
              hubs on an evergreen campus along Old Karur Road, Dindigul, serving thousands of students across
              diverse disciplines.
            </p>
          </div>

          <div className="bg-[#9EBC82] rounded-2xl p-8">
            <div className="flex items-center gap-3 mb-6">
              <Building2 size={28} style={{ color: '#27442B' }} />
              <h3 className="text-2xl font-bold" style={{ color: '#27442B', fontFamily: 'Georgia, serif' }}>
                Institutions Under the Trust
              </h3>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {institutions.map((inst) => (
                <div key={inst} className="flex items-center gap-3 bg-white p-4 rounded-xl shadow-sm">
                  <CheckCircle2 size={18} style={{ color: '#567A5A' }} className="flex-shrink-0" />
                  <span className="text-gray-700 text-sm font-medium">{inst}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

export function LeadershipPage() {
  return (
    <div>
      <PageBanner
        category="About"
        title="Leadership"
        subtitle="Guided by visionary trustees and experienced academic administrators."
      />
      <LeadershipSection />
    </div>
  )
}

export function PrincipalPage() {
  return (
    <div>
      <PageBanner
        category="About"
        title="Principal"
        subtitle="Academic leadership guiding GTN College of Pharmacy's inaugural 2026–27 batch."
      />
      <section className="py-16 bg-white">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-[#CBE0B9]/30 rounded-2xl p-8 sm:p-12 border border-[#567A5A]/20 shadow-lg flex flex-col md:flex-row gap-8 items-center md:items-start">
            <div className="w-52 h-60 rounded-2xl overflow-hidden shadow-xl flex-shrink-0 bg-white border-4 border-white">
              <img
                src="/images/principal.png"
                alt="Dr. DheenKumar M.Pharm., Ph.D."
                className="w-full h-full object-cover object-top"
              />
            </div>
            <div className="flex-1 space-y-4 text-center md:text-left">
              <div>
                <span
                  className="inline-block text-xs font-bold tracking-widest uppercase px-3 py-1 rounded-full mb-3"
                  style={{ backgroundColor: '#9EBC82', color: '#27442B' }}
                >
                  Principal&apos;s Message
                </span>
                <h2 className="text-3xl font-bold" style={{ fontFamily: 'Georgia, serif', color: '#27442B' }}>
                  Dr. DheenKumar, M.Pharm., Ph.D.
                </h2>
                <p className="text-sm font-semibold mt-1" style={{ color: '#567A5A' }}>
                  Principal, GTN College of Pharmacy
                </p>
              </div>
              <p className="text-gray-700 leading-relaxed">
                &ldquo;Welcome to GTN College of Pharmacy. As we embark on our inaugural academic journey in
                2026–27 with B.Pharm (100 seats) and D.Pharm (60 seats), our focus is on nurturing competent,
                compassionate, and research-driven pharmacy professionals.&rdquo;
              </p>
              <p className="text-gray-700 leading-relaxed">
                &ldquo;With modern laboratories, a rich library, experienced faculty, and the strong 60+ year
                legacy of the G.T. Narayanaswamy Naidu Charitable Trust, we are committed to providing an
                academically rigorous and student-centric environment where every learner can thrive.&rdquo;
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

export function FacultyStaffPage() {
  const departments = [
    {
      name: 'Department of Pharmaceutics',
      focus: 'Dosage form design, formulation development, industrial pharmacy, and biopharmaceutics.',
    },
    {
      name: 'Department of Pharmaceutical Chemistry',
      focus: 'Medicinal chemistry, organic synthesis, pharmaceutical analysis, and quality assurance.',
    },
    {
      name: 'Department of Pharmacology',
      focus: 'Drug action mechanisms, toxicology, clinical pharmacology, and experimental pharmacology.',
    },
    {
      name: 'Department of Pharmacognosy',
      focus: 'Medicinal plants, phytochemistry, herbal formulations, and natural product research.',
    },
    {
      name: 'Department of Pharmacy Practice',
      focus: 'Hospital pharmacy, community pharmacy, patient counseling, and clinical care.',
    },
  ]

  return (
    <div>
      <PageBanner
        category="About"
        title="Faculty & Staff"
        subtitle="Dedicated academicians and pharmacy professionals mentoring our inaugural 2026–27 batch."
      />
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mb-12">
            <h2 className="text-3xl font-bold mb-4" style={{ fontFamily: 'Georgia, serif', color: '#27442B' }}>
              Academic Departments
            </h2>
            <p className="text-gray-600 leading-relaxed">
              Our faculty team is appointed strictly in accordance with Pharmacy Council of India (PCI) and
              The Tamil Nadu Dr. M.G.R. Medical University norms, bringing together experienced professors,
              researchers, and clinical mentors for both B.Pharm and D.Pharm students.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {departments.map((dept) => (
              <div key={dept.name} className="p-6 rounded-2xl border border-gray-100 bg-[#CBE0B9] hover:shadow-md transition-shadow">
                <Users size={28} style={{ color: '#567A5A' }} className="mb-4" />
                <h3 className="text-lg font-bold mb-2" style={{ color: '#27442B' }}>
                  {dept.name}
                </h3>
                <p className="text-gray-600 text-sm leading-relaxed">{dept.focus}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}

export function HandbookCalendarPage() {
  const milestones = [
    { date: 'June 2026', event: 'Admissions Open for 1st Batch (B.Pharm 100 Seats & D.Pharm 60 Seats)' },
    { date: 'July 2026', event: 'Counseling, Document Verification & Seat Allotment' },
    { date: 'August 2026', event: 'Inaugural Batch Induction & Orientation Programme' },
    { date: 'September 2026', event: 'Commencement of Odd Semester / First Year Classes' },
    { date: 'November 2026', event: 'First Internal Assessment & Practical Evaluations' },
    { date: 'January 2027', event: 'University / Board Theory & Practical Examinations' },
  ]

  return (
    <div>
      <PageBanner
        category="About"
        title="Handbook & Calendar"
        subtitle="Academic Calendar 2026–27 and Student Code of Conduct for GTN College of Pharmacy."
      />
      <section className="py-16 bg-white">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <div>
            <h2 className="text-2xl font-bold mb-6 flex items-center gap-2" style={{ color: '#27442B', fontFamily: 'Georgia, serif' }}>
              <Calendar size={24} style={{ color: '#567A5A' }} />
              Academic Calendar 2026–27 (Inaugural Batch)
            </h2>
            <div className="space-y-3">
              {milestones.map((m) => (
                <div key={m.date} className="flex flex-col sm:flex-row sm:items-center gap-3 p-4 rounded-xl border border-gray-100 bg-[#CBE0B9]">
                  <span className="font-bold text-sm px-3 py-1 rounded-full w-fit" style={{ backgroundColor: '#27442B', color: '#fff' }}>
                    {m.date}
                  </span>
                  <span className="text-gray-700 font-medium">{m.event}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="p-6 rounded-2xl bg-[#9EBC82] border border-gray-200">
            <h3 className="text-xl font-bold mb-3 flex items-center gap-2" style={{ color: '#27442B' }}>
              <BookOpen size={20} style={{ color: '#567A5A' }} />
              Key Student Guidelines
            </h3>
            <ul className="space-y-2 text-sm text-gray-600 list-disc pl-5">
              <li>Minimum 80% attendance is mandatory to appear for University / Board examinations as per PCI norms.</li>
              <li>Laboratory coats and safety gear are compulsory inside all pharmacy laboratories.</li>
              <li>GTN College of Pharmacy maintains a strict zero-tolerance policy towards ragging in any form.</li>
            </ul>
          </div>
        </div>
      </section>
    </div>
  )
}
