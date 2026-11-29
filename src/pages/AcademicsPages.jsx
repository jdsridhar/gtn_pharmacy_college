import PageBanner from '../components/PageBanner'
import { GraduationCap, BookOpen, CheckCircle2, ClipboardCheck, FileText } from 'lucide-react'

export function BPharmPage() {
  return (
    <div>
      <PageBanner
        category="Academics"
        title="B.Pharm (Bachelor of Pharmacy)"
        subtitle="4-Year Undergraduate Degree Programme • 100 Seats • Inaugural Batch 2026–27"
      />
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2 space-y-6">
              <h2 className="text-3xl font-bold" style={{ fontFamily: 'Georgia, serif', color: '#27442B' }}>
                Programme Overview
              </h2>
              <p className="text-gray-600 leading-relaxed">
                The <strong>Bachelor of Pharmacy (B.Pharm)</strong> is a 4-year (8-semester) full-time
                undergraduate degree programme designed to build strong expertise in pharmaceutical sciences,
                drug formulation, quality control, pharmacology, and clinical pharmacy practice.
              </p>
              <h3 className="text-xl font-bold" style={{ color: '#27442B' }}>Eligibility Criteria</h3>
              <ul className="space-y-2 text-gray-600">
                <li className="flex items-start gap-2">
                  <CheckCircle2 size={18} style={{ color: '#567A5A' }} className="mt-1 flex-shrink-0" />
                  <span>Pass in 10+2 examination with Physics, Chemistry, and Biology/Mathematics from a recognized board.</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 size={18} style={{ color: '#567A5A' }} className="mt-1 flex-shrink-0" />
                  <span>Minimum age of 17 years on or before 31st December of the year of admission.</span>
                </li>
              </ul>
              <h3 className="text-xl font-bold" style={{ color: '#27442B' }}>Career Opportunities</h3>
              <p className="text-gray-600 leading-relaxed">
                Graduates can pursue careers in Pharmaceutical Manufacturing, Quality Control &amp; Assurance,
                Clinical Research, Drug Regulatory Affairs, Hospital &amp; Community Pharmacy, Pharmacovigilance,
                or higher studies (M.Pharm / MBA / Ph.D).
              </p>
            </div>
            <div className="bg-[#27442B] text-white rounded-2xl p-8 h-fit space-y-5">
              <GraduationCap size={40} style={{ color: '#567A5A' }} />
              <h3 className="text-xl font-bold">Quick Facts</h3>
              <div className="space-y-3 text-sm">
                <div className="flex justify-between border-b border-white/15 pb-2">
                  <span className="text-white/70">Duration</span>
                  <span className="font-semibold">4 Years (8 Semesters)</span>
                </div>
                <div className="flex justify-between border-b border-white/15 pb-2">
                  <span className="text-white/70">Annual Intake</span>
                  <span className="font-semibold" style={{ color: '#567A5A' }}>100 Seats</span>
                </div>
                <div className="flex justify-between border-b border-white/15 pb-2">
                  <span className="text-white/70">First Batch</span>
                  <span className="font-semibold">2026–27</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-white/70">Approval</span>
                  <span className="font-semibold">PCI, New Delhi</span>
                </div>
              </div>
              <a
                href="https://gtngroupofinstitutions.in/"
                target="_blank"
                rel="noopener noreferrer"
                className="block w-full text-center py-3 rounded-lg font-semibold text-sm"
                style={{ backgroundColor: '#567A5A', color: '#ffffff' }}
              >
                Apply for B.Pharm →
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

export function DPharmPage() {
  return (
    <div>
      <PageBanner
        category="Academics"
        title="D.Pharm (Diploma in Pharmacy)"
        subtitle="2-Year Diploma Programme • 60 Seats • Inaugural Batch 2026–27"
      />
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2 space-y-6">
              <h2 className="text-3xl font-bold" style={{ fontFamily: 'Georgia, serif', color: '#27442B' }}>
                Programme Overview
              </h2>
              <p className="text-gray-600 leading-relaxed">
                The <strong>Diploma in Pharmacy (D.Pharm)</strong> is a 2-year career-oriented diploma programme
                structured under PCI Education Regulations (ER-2020), followed by mandatory practical training
                in a hospital or community pharmacy.
              </p>
              <h3 className="text-xl font-bold" style={{ color: '#27442B' }}>Eligibility Criteria</h3>
              <ul className="space-y-2 text-gray-600">
                <li className="flex items-start gap-2">
                  <CheckCircle2 size={18} style={{ color: '#567A5A' }} className="mt-1 flex-shrink-0" />
                  <span>Pass in 10+2 examination (Science stream with Physics, Chemistry, and Biology or Mathematics).</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 size={18} style={{ color: '#567A5A' }} className="mt-1 flex-shrink-0" />
                  <span>Eligible for registration as a Registered Pharmacist and lateral entry to 2nd year B.Pharm.</span>
                </li>
              </ul>
              <h3 className="text-xl font-bold" style={{ color: '#27442B' }}>Career Opportunities</h3>
              <p className="text-gray-600 leading-relaxed">
                D.Pharm graduates are qualified to work as Registered Pharmacists in government and private
                hospitals, establish independent retail pharmacies, or join pharmaceutical distribution and
                manufacturing units.
              </p>
            </div>
            <div className="bg-[#1E3622] text-white rounded-2xl p-8 h-fit space-y-5">
              <BookOpen size={40} style={{ color: '#567A5A' }} />
              <h3 className="text-xl font-bold">Quick Facts</h3>
              <div className="space-y-3 text-sm">
                <div className="flex justify-between border-b border-white/15 pb-2">
                  <span className="text-white/70">Duration</span>
                  <span className="font-semibold">2 Years + Training</span>
                </div>
                <div className="flex justify-between border-b border-white/15 pb-2">
                  <span className="text-white/70">Annual Intake</span>
                  <span className="font-semibold" style={{ color: '#567A5A' }}>60 Seats</span>
                </div>
                <div className="flex justify-between border-b border-white/15 pb-2">
                  <span className="text-white/70">First Batch</span>
                  <span className="font-semibold">2026–27</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-white/70">Regulation</span>
                  <span className="font-semibold">PCI ER-2020</span>
                </div>
              </div>
              <a
                href="https://gtngroupofinstitutions.in/"
                target="_blank"
                rel="noopener noreferrer"
                className="block w-full text-center py-3 rounded-lg font-semibold text-sm"
                style={{ backgroundColor: '#567A5A', color: '#ffffff' }}
              >
                Apply for D.Pharm →
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

export function CurriculumPage() {
  return (
    <div>
      <PageBanner
        category="Academics"
        title="Curriculum"
        subtitle="PCI-prescribed syllabus blending theoretical foundations with extensive laboratory & clinical practice."
      />
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="p-8 rounded-2xl border border-gray-100 bg-[#CBE0B9]">
            <FileText size={32} style={{ color: '#27442B' }} className="mb-4" />
            <h3 className="text-2xl font-bold mb-3" style={{ color: '#27442B', fontFamily: 'Georgia, serif' }}>
              B.Pharm Curriculum (8 Semesters)
            </h3>
            <ul className="space-y-2 text-sm text-gray-600 list-disc pl-5">
              <li>Human Anatomy &amp; Physiology, Pharmaceutical Analysis &amp; Pharmaceutics</li>
              <li>Pharmaceutical Organic &amp; Medicinal Chemistry</li>
              <li>Pharmacology, Pharmacognosy &amp; Phytochemistry</li>
              <li>Industrial Pharmacy, Biopharmaceutics &amp; Pharmacokinetics</li>
              <li>Practice School, Project Work &amp; Industrial Training</li>
            </ul>
          </div>
          <div className="p-8 rounded-2xl border border-gray-100 bg-[#CBE0B9]">
            <BookOpen size={32} style={{ color: '#567A5A' }} className="mb-4" />
            <h3 className="text-2xl font-bold mb-3" style={{ color: '#27442B', fontFamily: 'Georgia, serif' }}>
              D.Pharm Curriculum (ER-2020)
            </h3>
            <ul className="space-y-2 text-sm text-gray-600 list-disc pl-5">
              <li>Year 1: Pharmaceutics, Pharmaceutical Chemistry, Pharmacognosy, Human Anatomy &amp; Physiology, Social Pharmacy</li>
              <li>Year 2: Pharmacology, Community Pharmacy &amp; Management, Biochemistry &amp; Clinical Pathology, Pharmacotherapeutics, Hospital &amp; Clinical Pharmacy, Pharmacy Law &amp; Ethics</li>
              <li>500 Hours of Practical Training in Hospital / Community Pharmacy</li>
            </ul>
          </div>
        </div>
      </section>
    </div>
  )
}

export function ExaminationPage() {
  return (
    <div>
      <PageBanner
        category="Academics"
        title="Examination"
        subtitle="Continuous internal assessment and University / Board examination guidelines."
      />
      <section className="py-16 bg-white">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="p-8 rounded-2xl bg-[#9EBC82] space-y-4">
            <ClipboardCheck size={36} style={{ color: '#27442B' }} />
            <h2 className="text-2xl font-bold" style={{ color: '#27442B', fontFamily: 'Georgia, serif' }}>
              Assessment &amp; Evaluation Pattern
            </h2>
            <p className="text-gray-600 leading-relaxed">
              Examinations for B.Pharm are conducted under the regulations of{' '}
              <strong>The Tamil Nadu Dr. M.G.R. Medical University, Chennai</strong>, and D.Pharm examinations
              are conducted by the <strong>Board of Examining Authority (DME), Tamil Nadu</strong>.
            </p>
            <ul className="space-y-2 text-sm text-gray-700 list-disc pl-5">
              <li>Sessional (Internal) Assessments: Theory and Practical tests conducted periodically each semester/year.</li>
              <li>Minimum 80% attendance in both theory and practical classes is required for exam eligibility.</li>
              <li>Minimum 50% aggregate marks required to pass in theory and practical examinations separately.</li>
            </ul>
          </div>
        </div>
      </section>
    </div>
  )
}
