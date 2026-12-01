import PageBanner from '../components/PageBanner'
import { Link } from 'react-router-dom'
import { CheckCircle2, CreditCard, Award, Phone, MapPin, FileCheck, Wrench, Building2, Mail } from 'lucide-react'

export function HowToApplyPage() {
  const steps = [
    { step: '01', title: 'Online Registration', desc: 'Visit the GTN Group Admissions Portal and select GTN College of Pharmacy (B.Pharm or D.Pharm).' },
    { step: '02', title: 'Document Submission', desc: 'Upload or submit 10th, +2 marksheets, Transfer Certificate, Community Certificate, and photographs.' },
    { step: '03', title: 'Counseling & Verification', desc: 'Attend campus counseling and original certificate verification with our admissions team.' },
    { step: '04', title: 'Admission Confirmation', desc: 'Complete fee payment to confirm your seat in our inaugural batch.' },
  ]

  return (
    <div>
      <PageBanner
        category="Admissions"
        title="How to Apply"
        subtitle="Applications Open — B.Pharm (100 Seats) & D.Pharm (60 Seats)."
      />
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {steps.map((s) => (
              <div key={s.step} className="p-6 rounded-2xl bg-[#CBE0B9] border border-gray-100">
                <div className="text-3xl font-bold mb-3" style={{ color: '#567A5A', fontFamily: 'Georgia, serif' }}>
                  {s.step}
                </div>
                <h3 className="font-bold text-lg mb-2" style={{ color: '#27442B' }}>{s.title}</h3>
                <p className="text-gray-600 text-sm leading-relaxed">{s.desc}</p>
              </div>
            ))}
          </div>

          <div className="p-8 rounded-2xl text-white flex flex-col md:flex-row items-center justify-between gap-6" style={{ backgroundColor: '#27442B' }}>
            <div>
              <h3 className="text-2xl font-bold mb-2">Ready to Apply?</h3>
              <p className="text-white/80 text-sm">Apply online through the official G.T.N. Group of Institutions admissions portal.</p>
            </div>
            <a
              href="https://gtngroupofinstitutions.in/"
              target="_blank"
              rel="noopener noreferrer"
              className="px-6 py-3 rounded-lg font-semibold text-sm flex-shrink-0"
              style={{ backgroundColor: '#567A5A', color: '#ffffff' }}
            >
              Apply Online Now →
            </a>
          </div>
        </div>
      </section>
    </div>
  )
}

export function FeeStructurePage() {
  return (
    <div>
      <PageBanner
        category="Admissions"
        title="Fee Structure"
        subtitle="Affordable, transparent fee structure regulated as per Government of Tamil Nadu & University norms."
      />
      <section className="py-16 bg-white">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="p-8 rounded-2xl border border-gray-200 bg-[#CBE0B9]">
              <CreditCard size={32} style={{ color: '#27442B' }} className="mb-4" />
              <h3 className="text-2xl font-bold mb-2" style={{ color: '#27442B' }}>B.Pharm (4 Years)</h3>
              <p className="text-sm text-gray-500 mb-4">Annual Intake: 100 Seats</p>
              <p className="text-gray-600 text-sm leading-relaxed">
                Tuition and laboratory fees follow the Tamil Nadu Government Fee Fixation Committee guidelines
                for self-financing pharmacy colleges. Contact the Admissions Office for the detailed fee schedule.
              </p>
            </div>
            <div className="p-8 rounded-2xl border border-gray-200 bg-[#CBE0B9]">
              <CreditCard size={32} style={{ color: '#567A5A' }} className="mb-4" />
              <h3 className="text-2xl font-bold mb-2" style={{ color: '#27442B' }}>D.Pharm (2 Years)</h3>
              <p className="text-sm text-gray-500 mb-4">Annual Intake: 60 Seats</p>
              <p className="text-gray-600 text-sm leading-relaxed">
                Affordable annual fee structure including laboratory, library, and examination registration support.
                Hostel and bus fees are optional based on requirement.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

export function ScholarshipsPage() {
  const scholarships = [
    'Government of Tamil Nadu SC / ST / SCC Post-Matric Scholarship',
    'BC / MBC / DNC Welfare Scholarships',
    'First Graduate Tuition Fee Concession (as per Govt. norms)',
    'Pudhumai Penn & Tamil Pudhalvan Schemes (for eligible Government school students)',
    'GTN Trust Merit & Sports Scholarships for deserving students',
  ]

  return (
    <div>
      <PageBanner
        category="Admissions"
        title="Scholarships"
        subtitle="Supporting meritorious and deserving students through Government and Trust scholarships."
      />
      <section className="py-16 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          <Award size={40} style={{ color: '#567A5A' }} />
          <h2 className="text-3xl font-bold" style={{ fontFamily: 'Georgia, serif', color: '#27442B' }}>
            Available Scholarship Schemes
          </h2>
          <div className="space-y-3">
            {scholarships.map((s) => (
              <div key={s} className="flex items-center gap-3 p-4 rounded-xl bg-[#9EBC82]">
                <CheckCircle2 size={18} style={{ color: '#27442B' }} className="flex-shrink-0" />
                <span className="text-gray-700 font-medium text-sm">{s}</span>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}

export function ContactAdmissionsPage() {
  return (
    <div>
      <PageBanner
        category="Admissions"
        title="Contact Admissions"
        subtitle="Reach our dedicated admissions counselors for B.Pharm and D.Pharm admissions."
      />
      <section className="py-16 bg-white">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="p-8 rounded-2xl bg-[#27442B] text-white space-y-4">
            <Phone size={32} style={{ color: '#567A5A' }} />
            <h3 className="text-2xl font-bold">Admission Helplines</h3>
            <div className="text-white/80 text-sm flex flex-wrap items-baseline gap-x-2 gap-y-1">
              <span>Contact:</span>
              <a href="tel:+917904459991" className="underline whitespace-nowrap">+91 7904459991</a>
              <span>/</span>
              <a href="tel:+918870208723" className="underline whitespace-nowrap">+91 8870208723</a>
              <span>/</span>
              <a href="tel:+917449033313" className="underline whitespace-nowrap">+91 7449033313</a>
            </div>
            <p className="text-white/80 text-sm">Email: <a href="mailto:gtnpharmacy2024@gmail.com" className="underline">gtnpharmacy2024@gmail.com</a></p>
            </div>
          <div className="p-8 rounded-2xl bg-[#9EBC82] space-y-4">
            <MapPin size={32} style={{ color: '#27442B' }} />
            <h3 className="text-2xl font-bold" style={{ color: '#27442B' }}>Campus Admissions Office</h3>
            <p className="text-gray-600 text-sm leading-relaxed">
              GTN College of Pharmacy,<br />
              Old Karur Road, G.T.N. Nagar,<br />
              Dindigul – 624 005, Tamil Nadu.
            </p>
            <Link to="/contact" className="inline-block text-sm font-semibold underline" style={{ color: '#27442B' }}>
              Send an Online Enquiry →
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}

export function StudentFeePaymentPage() {
  return (
    <div>
      <PageBanner
        title="Student Fee Payment"
        subtitle="Online fee payment portal status and Accounts Department contact details."
        category="Admissions"
      />
      <section className="py-16 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="p-8 sm:p-10 rounded-2xl bg-[#CBE0B9] border border-[#9EBC82] space-y-5">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#27442B] text-white text-xs font-semibold uppercase tracking-wider">
              <Wrench size={14} />
              <span>Under Maintenance</span>
            </div>
            <h2
              className="text-2xl sm:text-3xl font-bold"
              style={{ fontFamily: 'Georgia, serif', color: '#27442B' }}
            >
              Online Fee Payment Portal is Currently Under Maintenance
            </h2>
            <p className="text-gray-700 leading-relaxed">
              We are currently upgrading our online student fee payment portal. During this maintenance period,
              students and parents are kindly requested to visit or discuss fee payments directly with the
              <strong> Accounts Department</strong> at the campus administrative office.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="p-6 rounded-2xl bg-[#27442B] text-white space-y-3">
              <Building2 size={28} style={{ color: '#CBE0B9' }} />
              <h3 className="text-xl font-bold">Accounts Department</h3>
              <p className="text-white/80 text-sm leading-relaxed">
                GTN College of Pharmacy,<br />
                Old Karur Road, G.T.N. Nagar,<br />
                Dindigul – 624 005, Tamil Nadu.
              </p>
              <p className="text-white/75 text-xs">
                Office Hours: Monday – Friday, 9:30 AM – 4:00 PM
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-[#f9fafb] border border-gray-200 space-y-3">
              <Phone size={28} style={{ color: '#27442B' }} />
              <h3 className="text-xl font-bold" style={{ color: '#27442B' }}>Need Assistance?</h3>
              <div className="text-gray-700 text-sm flex flex-wrap items-baseline gap-x-2 gap-y-1">
                <span>Phone:</span>
                <a href="tel:+917904459991" className="underline whitespace-nowrap text-[#27442B]">+91 7904459991</a>
                <span>/</span>
                <a href="tel:+918870208723" className="underline whitespace-nowrap text-[#27442B]">+91 8870208723</a>
                <span>/</span>
                <a href="tel:+917449033313" className="underline whitespace-nowrap text-[#27442B]">+91 7449033313</a>
              </div>
              <p className="text-gray-700 text-sm flex items-center gap-2">
                <Mail size={15} style={{ color: '#567A5A' }} />
                <a href="mailto:gtnpharmacy2024@gmail.com" className="underline text-[#27442B]">
                  gtnpharmacy2024@gmail.com
                </a>
              </p>
              <Link
                to="/contact"
                className="inline-block mt-2 px-5 py-2.5 rounded-lg text-sm font-semibold text-white hover:opacity-95 transition-opacity"
                style={{ backgroundColor: '#27442B' }}
              >
                Contact Office →
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
