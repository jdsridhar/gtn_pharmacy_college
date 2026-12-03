import { Link } from 'react-router-dom'
import PageBanner from '../components/PageBanner'
import {
  ShieldAlert,
  Scale,
  MessageSquareWarning,
  Users,
  Award,
  FlaskConical,
  CheckCircle2,
  Phone,
  Mail,
  FileText,
  ArrowRight,
} from 'lucide-react'

const committeeDirectory = [
  {
    title: 'Anti-Ragging Committee',
    to: '/committees/anti-ragging',
    icon: ShieldAlert,
    mandate:
      'Ensures a 100% ragging-free campus in strict compliance with UGC & Pharmacy Council of India (PCI) regulations.',
  },
  {
    title: 'Internal Complaints Committee (ICC)',
    to: '/committees/internal-complaints',
    icon: Scale,
    mandate:
      'Promotes a safe, respectful, and gender-sensitive environment for all students, faculty, and staff.',
  },
  {
    title: 'Grievance Redressal Committee',
    to: '/committees/grievance-redressal',
    icon: MessageSquareWarning,
    mandate:
      'Provides a transparent and timely mechanism to address academic, administrative, and campus-related grievances.',
  },
  {
    title: 'SC / ST Welfare Committee',
    to: '/committees/sc-st-welfare',
    icon: Users,
    mandate:
      'Safeguards equal opportunity, scholarship facilitation, and academic support for SC/ST and minority students.',
  },
  {
    title: 'Internal Quality Assurance Cell (IQAC)',
    to: '/committees/iqac',
    icon: Award,
    mandate:
      'Drives continuous quality enhancement in pharmaceutical education, laboratory standards, and institutional governance.',
  },
  {
    title: 'Ethics & Research Committee',
    to: '/committees/ethics-research',
    icon: FlaskConical,
    mandate:
      'Oversees ethical compliance in pharmaceutical research, animal ethics guidelines, and student project protocols.',
  },
]

function CommitteeMembersTable({ members }) {
  return (
    <div className="overflow-x-auto rounded-2xl border border-gray-200 shadow-sm">
      <table className="w-full text-left border-collapse">
        <thead>
          <tr style={{ backgroundColor: '#27442B' }} className="text-white text-sm">
            <th className="py-3.5 px-5 font-semibold">S.No</th>
            <th className="py-3.5 px-5 font-semibold">Role / Designation</th>
            <th className="py-3.5 px-5 font-semibold">Representation</th>
            <th className="py-3.5 px-5 font-semibold">Committee Position</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-gray-100 bg-white text-sm text-gray-700">
          {members.map((m, idx) => (
            <tr key={m.role + idx} className="hover:bg-[#CBE0B9]/25 transition-colors">
              <td className="py-3.5 px-5 font-medium text-gray-500">{idx + 1}</td>
              <td className="py-3.5 px-5 font-semibold" style={{ color: '#27442B' }}>
                {m.role}
              </td>
              <td className="py-3.5 px-5">{m.representation}</td>
              <td className="py-3.5 px-5">
                <span
                  className="inline-block px-3 py-1 rounded-full text-xs font-semibold"
                  style={{ backgroundColor: '#CBE0B9', color: '#27442B' }}
                >
                  {m.position}
                </span>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

function CommitteeContactBox({ helpline, email, note }) {
  return (
    <div className="p-6 sm:p-8 rounded-2xl bg-[#9EBC82]/40 border border-[#567A5A]/25 flex flex-col md:flex-row md:items-center justify-between gap-6">
      <div className="space-y-2 max-w-2xl">
        <h3 className="text-xl font-bold" style={{ color: '#27442B', fontFamily: 'Georgia, serif' }}>
          Need to Reach This Committee?
        </h3>
        <p className="text-sm text-gray-700 leading-relaxed">{note}</p>
      </div>
      <div className="flex flex-col gap-2 text-sm flex-shrink-0">
        {helpline && (
          <a
            href={`tel:${helpline.replace(/\s+/g, '')}`}
            className="inline-flex items-center gap-2 font-semibold px-4 py-2.5 rounded-lg text-white transition-opacity hover:opacity-90"
            style={{ backgroundColor: '#27442B' }}
          >
            <Phone size={15} />
            <span>{helpline}</span>
          </a>
        )}
        {email && (
          <a
            href={`mailto:${email}`}
            className="inline-flex items-center gap-2 font-semibold px-4 py-2.5 rounded-lg border transition-colors bg-white hover:bg-gray-50"
            style={{ color: '#27442B', borderColor: '#567A5A' }}
          >
            <Mail size={15} />
            <span>{email}</span>
          </a>
        )}
      </div>
    </div>
  )
}

export function CommitteesOverviewPage() {
  return (
    <div>
      <PageBanner
        category="Committees"
        title="Statutory & Institutional Committees"
        subtitle="Transparent governance, student welfare, and regulatory compliance at GTN College of Pharmacy."
      />
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mb-12">
            <h2 className="text-3xl font-bold mb-4" style={{ fontFamily: 'Georgia, serif', color: '#27442B' }}>
              Governance &amp; Student Support Framework
            </h2>
            <p className="text-gray-600 leading-relaxed">
              In accordance with the norms of the Pharmacy Council of India (PCI), The Tamil Nadu Dr. M.G.R.
              Medical University, and the University Grants Commission (UGC), GTN College of Pharmacy has
              constituted dedicated statutory and institutional committees to uphold academic quality,
              campus safety, and student welfare.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {committeeDirectory.map((item) => {
              const Icon = item.icon
              return (
                <Link
                  key={item.to}
                  to={item.to}
                  className="group p-6 rounded-2xl border border-gray-100 bg-[#CBE0B9]/40 hover:bg-[#CBE0B9]/70 hover:shadow-md transition-all flex flex-col justify-between"
                >
                  <div>
                    <div
                      className="w-12 h-12 rounded-xl flex items-center justify-center mb-4"
                      style={{ backgroundColor: '#27442B', color: '#ffffff' }}
                    >
                      <Icon size={24} />
                    </div>
                    <h3 className="text-xl font-bold mb-2" style={{ color: '#27442B', fontFamily: 'Georgia, serif' }}>
                      {item.title}
                    </h3>
                    <p className="text-gray-600 text-sm leading-relaxed mb-5">{item.mandate}</p>
                  </div>
                  <span
                    className="inline-flex items-center gap-1.5 text-sm font-semibold group-hover:translate-x-1 transition-transform"
                    style={{ color: '#27442B' }}
                  >
                    <span>View Committee Details</span>
                    <ArrowRight size={15} />
                  </span>
                </Link>
              )
            })}
          </div>
        </div>
      </section>
    </div>
  )
}

export function AntiRaggingCommitteePage() {
  const objectives = [
    'Maintain a strict zero-tolerance policy against ragging in any form inside the campus, hostels, and transit.',
    'Conduct orientation and awareness sessions on UGC & PCI Anti-Ragging Regulations for all incoming B.Pharm and D.Pharm students.',
    'Monitor hostels, laboratories, corridors, and common areas through the Anti-Ragging Squad.',
    'Collect mandatory online Anti-Ragging Undertakings from students and parents at the time of admission.',
  ]

  const members = [
    { role: 'Dr. DheenKumar, M.Pharm., Ph.D.', representation: 'Head of the Institution (Principal)', position: 'Chairperson' },
    { role: 'Senior Professor, Dept. of Pharmaceutics', representation: 'Faculty Representative', position: 'Convener' },
    { role: 'Representative from Civil / Police Administration', representation: 'External Administration', position: 'Member' },
    { role: 'Representative from Local Media / NGO', representation: 'Community Representative', position: 'Member' },
    { role: 'Hostel Warden (Boys & Girls)', representation: 'Hostel Administration', position: 'Members' },
    { role: 'Senior & Fresher Student Representatives', representation: 'Student Body (B.Pharm & D.Pharm)', position: 'Members' },
    { role: 'Parent Representatives', representation: 'Parents Association', position: 'Members' },
  ]

  return (
    <div>
      <PageBanner
        category="Committees"
        title="Anti-Ragging Committee"
        subtitle="Zero-tolerance commitment to a safe, welcoming, and ragging-free campus environment."
      />
      <section className="py-16 bg-white">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div>
            <h2 className="text-3xl font-bold mb-4" style={{ fontFamily: 'Georgia, serif', color: '#27442B' }}>
              Policy &amp; Objectives
            </h2>
            <p className="text-gray-600 leading-relaxed mb-6">
              GTN College of Pharmacy strictly adheres to the UGC Regulations on Curbing the Menace of Ragging
              in Higher Educational Institutions and the directives of the Pharmacy Council of India (PCI).
              Ragging is a punishable offense and any violation invites immediate disciplinary and legal action.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {objectives.map((obj) => (
                <div key={obj} className="flex items-start gap-3 p-4 rounded-xl bg-[#CBE0B9]/40 border border-gray-100">
                  <CheckCircle2 size={18} style={{ color: '#567A5A' }} className="flex-shrink-0 mt-0.5" />
                  <span className="text-sm text-gray-700 leading-relaxed">{obj}</span>
                </div>
              ))}
            </div>
          </div>

          <div>
            <h3 className="text-2xl font-bold mb-5" style={{ fontFamily: 'Georgia, serif', color: '#27442B' }}>
              Committee Composition
            </h3>
            <CommitteeMembersTable members={members} />
          </div>

          <CommitteeContactBox
            helpline="+91 7904459991"
            email="gtnpharmacy2024@gmail.com"
            note="Students or parents can report any incident immediately to the 24x7 Campus Anti-Ragging Helpline or the National Anti-Ragging Helpline (1800-180-5522). All reports are treated with strict confidentiality."
          />
        </div>
      </section>
    </div>
  )
}

export function InternalComplaintsCommitteePage() {
  const functions = [
    'Ensure a safe, dignified, and harassment-free campus for women students, faculty, and non-teaching staff.',
    'Conduct gender-sensitization workshops, awareness drives, and legal literacy sessions.',
    'Receive, inquire into, and resolve complaints in strict accordance with the Sexual Harassment of Women at Workplace (Prevention, Prohibition and Redressal) Act, 2013.',
    'Maintain complete confidentiality throughout the inquiry and redressal process.',
  ]

  const members = [
    { role: 'Senior Woman Faculty Member', representation: 'Presiding Officer', position: 'Chairperson' },
    { role: 'Two Faculty Representatives', representation: 'Teaching Staff', position: 'Members' },
    { role: 'Two Non-Teaching Staff Representatives', representation: 'Administrative Staff', position: 'Members' },
    { role: 'External NGO / Legal Representative', representation: 'External Expert', position: 'Member' },
    { role: 'Student Representatives', representation: 'B.Pharm & D.Pharm Students', position: 'Members' },
  ]

  return (
    <div>
      <PageBanner
        category="Committees"
        title="Internal Complaints Committee (ICC)"
        subtitle="Upholding dignity, gender equality, and a safe academic environment for everyone on campus."
      />
      <section className="py-16 bg-white">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div>
            <h2 className="text-3xl font-bold mb-4" style={{ fontFamily: 'Georgia, serif', color: '#27442B' }}>
              Mandate &amp; Responsibilities
            </h2>
            <p className="text-gray-600 leading-relaxed mb-6">
              Constituted as per the UGC (Prevention, Prohibition and Redressal of Sexual Harassment of Women
              Employees and Students in Higher Educational Institutions) Regulations, the Internal Complaints
              Committee works proactively to foster mutual respect and safety across the campus.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {functions.map((fn) => (
                <div key={fn} className="flex items-start gap-3 p-4 rounded-xl bg-[#CBE0B9]/40 border border-gray-100">
                  <CheckCircle2 size={18} style={{ color: '#567A5A' }} className="flex-shrink-0 mt-0.5" />
                  <span className="text-sm text-gray-700 leading-relaxed">{fn}</span>
                </div>
              ))}
            </div>
          </div>

          <div>
            <h3 className="text-2xl font-bold mb-5" style={{ fontFamily: 'Georgia, serif', color: '#27442B' }}>
              Committee Composition
            </h3>
            <CommitteeMembersTable members={members} />
          </div>

          <CommitteeContactBox
            helpline="+91 8870208723"
            email="gtnpharmacy2024@gmail.com"
            note="Complaints or requests for counseling may be submitted in writing to the Presiding Officer or via email. Strict confidentiality and fair hearing are guaranteed."
          />
        </div>
      </section>
    </div>
  )
}

export function GrievanceRedressalCommitteePage() {
  const scope = [
    'Academic matters including attendance, internal assessments, practical schedules, and examination records.',
    'Campus amenities such as library resources, laboratory access, hostel facilities, and transport.',
    'Admission, scholarship documentation, and fee-related clarifications.',
    'Fair, unbiased, and time-bound resolution within 15 working days of receiving a representation.',
  ]

  const members = [
    { role: 'Dr. DheenKumar, M.Pharm., Ph.D.', representation: 'Principal', position: 'Chairperson' },
    { role: 'Head of Department (Pharmacology)', representation: 'Senior Faculty', position: 'Convener' },
    { role: 'Head of Department (Pharmaceutical Chemistry)', representation: 'Senior Faculty', position: 'Member' },
    { role: 'Administrative Officer', representation: 'Office Administration', position: 'Member' },
    { role: 'Student Council Representatives', representation: 'B.Pharm & D.Pharm', position: 'Special Invitees' },
  ]

  return (
    <div>
      <PageBanner
        category="Committees"
        title="Grievance Redressal Committee"
        subtitle="A transparent, responsive forum for resolving student and stakeholder concerns."
      />
      <section className="py-16 bg-white">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div>
            <h2 className="text-3xl font-bold mb-4" style={{ fontFamily: 'Georgia, serif', color: '#27442B' }}>
              Scope &amp; Redressal Process
            </h2>
            <p className="text-gray-600 leading-relaxed mb-6">
              The Student Grievance Redressal Committee (SGRC) ensures that every student has an accessible
              and impartial channel to voice concerns related to academics or campus life without fear of
              retaliation.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {scope.map((item) => (
                <div key={item} className="flex items-start gap-3 p-4 rounded-xl bg-[#CBE0B9]/40 border border-gray-100">
                  <CheckCircle2 size={18} style={{ color: '#567A5A' }} className="flex-shrink-0 mt-0.5" />
                  <span className="text-sm text-gray-700 leading-relaxed">{item}</span>
                </div>
              ))}
            </div>
          </div>

          <div>
            <h3 className="text-2xl font-bold mb-5" style={{ fontFamily: 'Georgia, serif', color: '#27442B' }}>
              Committee Composition
            </h3>
            <CommitteeMembersTable members={members} />
          </div>

          <CommitteeContactBox
            helpline="+91 7449033313"
            email="gtnpharmacy2024@gmail.com"
            note="Students can submit grievances in the Suggestion & Grievance Box located at the Administrative Block or write directly to the Committee Convener."
          />
        </div>
      </section>
    </div>
  )
}

export function ScStWelfareCommitteePage() {
  const initiatives = [
    'Assist eligible SC/ST and minority students in applying for State and Central Government post-matric scholarships.',
    'Organize remedial coaching, bridge courses, and English/soft-skill enrichment sessions.',
    'Ensure strict implementation of reservation and equal opportunity policies in admissions and campus life.',
    'Address any discrimination-related concerns promptly with full institutional support.',
  ]

  const members = [
    { role: 'Dr. DheenKumar, M.Pharm., Ph.D.', representation: 'Principal', position: 'Chairperson' },
    { role: 'Faculty Coordinator (SC/ST Cell)', representation: 'Teaching Staff', position: 'Convener' },
    { role: 'Two Faculty Members', representation: 'Academic Departments', position: 'Members' },
    { role: 'Scholarship & Student Welfare Officer', representation: 'Administration', position: 'Member' },
    { role: 'Student Representatives', representation: 'B.Pharm & D.Pharm', position: 'Members' },
  ]

  return (
    <div>
      <PageBanner
        category="Committees"
        title="SC / ST Welfare Committee"
        subtitle="Promoting inclusivity, equal opportunity, and academic empowerment for every student."
      />
      <section className="py-16 bg-white">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div>
            <h2 className="text-3xl font-bold mb-4" style={{ fontFamily: 'Georgia, serif', color: '#27442B' }}>
              Equal Opportunity &amp; Student Support
            </h2>
            <p className="text-gray-600 leading-relaxed mb-6">
              GTN College of Pharmacy is committed to creating an inclusive academic community where students
              from all backgrounds receive dedicated mentorship, financial aid guidance, and equal access to
              every learning resource.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {initiatives.map((item) => (
                <div key={item} className="flex items-start gap-3 p-4 rounded-xl bg-[#CBE0B9]/40 border border-gray-100">
                  <CheckCircle2 size={18} style={{ color: '#567A5A' }} className="flex-shrink-0 mt-0.5" />
                  <span className="text-sm text-gray-700 leading-relaxed">{item}</span>
                </div>
              ))}
            </div>
          </div>

          <div>
            <h3 className="text-2xl font-bold mb-5" style={{ fontFamily: 'Georgia, serif', color: '#27442B' }}>
              Committee Composition
            </h3>
            <CommitteeMembersTable members={members} />
          </div>

          <CommitteeContactBox
            helpline="+91 7904459991"
            email="gtnpharmacy2024@gmail.com"
            note="For scholarship assistance, fee-waiver documentation, or academic mentoring support, contact the SC/ST Welfare Cell in the Student Support Office."
          />
        </div>
      </section>
    </div>
  )
}

export function IqacCommitteePage() {
  const focusAreas = [
    'Develop and benchmark quality parameters for B.Pharm and D.Pharm teaching, practicals, and clinical training.',
    'Facilitate faculty development programmes (FDPs), industry-academia workshops, and curriculum enrichment.',
    'Conduct periodic academic audits, laboratory safety reviews, and student feedback analysis.',
    'Document institutional best practices and prepare for future NAAC & NBA quality accreditations.',
  ]

  const members = [
    { role: 'Dr. DheenKumar, M.Pharm., Ph.D.', representation: 'Head of the Institution', position: 'Chairperson' },
    { role: 'Senior Professor, Dept. of Pharmacognosy', representation: 'IQAC Coordinator', position: 'Coordinator' },
    { role: 'All Heads of Departments', representation: 'Academic Leadership', position: 'Members' },
    { role: 'Management Trustee Representative', representation: 'G.T.N. Charitable Trust', position: 'Member' },
    { role: 'Industry & Hospital Pharmacy Expert', representation: 'External Stakeholder', position: 'Member' },
    { role: 'Student & Parent Nominees', representation: 'Stakeholder Representatives', position: 'Members' },
  ]

  return (
    <div>
      <PageBanner
        category="Committees"
        title="Internal Quality Assurance Cell (IQAC)"
        subtitle="Driving continuous excellence in pharmaceutical education, research, and governance."
      />
      <section className="py-16 bg-white">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div>
            <h2 className="text-3xl font-bold mb-4" style={{ fontFamily: 'Georgia, serif', color: '#27442B' }}>
              Quality Benchmarks &amp; Objectives
            </h2>
            <p className="text-gray-600 leading-relaxed mb-6">
              From our inaugural batch onwards, the Internal Quality Assurance Cell (IQAC) establishes a
              structured system for conscious, consistent, and catalytic improvement in the academic and
              administrative performance of GTN College of Pharmacy.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {focusAreas.map((item) => (
                <div key={item} className="flex items-start gap-3 p-4 rounded-xl bg-[#CBE0B9]/40 border border-gray-100">
                  <CheckCircle2 size={18} style={{ color: '#567A5A' }} className="flex-shrink-0 mt-0.5" />
                  <span className="text-sm text-gray-700 leading-relaxed">{item}</span>
                </div>
              ))}
            </div>
          </div>

          <div>
            <h3 className="text-2xl font-bold mb-5" style={{ fontFamily: 'Georgia, serif', color: '#27442B' }}>
              Cell Composition
            </h3>
            <CommitteeMembersTable members={members} />
          </div>

          <div className="p-6 rounded-2xl bg-[#CBE0B9]/30 border border-gray-200 flex items-start gap-4">
            <FileText size={24} style={{ color: '#27442B' }} className="flex-shrink-0 mt-1" />
            <div>
              <h4 className="font-bold text-lg mb-1" style={{ color: '#27442B' }}>
                Quality Policy Statement
              </h4>
              <p className="text-sm text-gray-700 leading-relaxed">
                GTN College of Pharmacy is dedicated to imparting outcome-based pharmaceutical education
                aligned with PCI regulations, ethical practice, and lifelong learning.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

export function EthicsResearchCommitteePage() {
  const responsibilities = [
    'Review and approve undergraduate research proposals and B.Pharm final-year project protocols.',
    'Ensure compliance with CPCSEA / CCSEA guidelines for pharmacology laboratory practices and alternatives to animal experiments.',
    'Promote ethical scientific publishing, plagiarism-free academic writing, and intellectual property awareness.',
    'Encourage faculty and student participation in national pharmacy conferences and funded research grants.',
  ]

  const members = [
    { role: 'Dr. DheenKumar, M.Pharm., Ph.D.', representation: 'Principal', position: 'Chairperson' },
    { role: 'Head of Department (Pharmacology)', representation: 'Research & Ethics Lead', position: 'Member Secretary' },
    { role: 'Heads of Pharmaceutics, Chemistry & Pharmacognosy', representation: 'Domain Experts', position: 'Members' },
    { role: 'Clinical / Hospital Pharmacy Specialist', representation: 'External Medical Expert', position: 'Member' },
    { role: 'Veterinary / CPCSEA Nominee (as applicable)', representation: 'Regulatory Nominee', position: 'Member' },
  ]

  return (
    <div>
      <PageBanner
        category="Committees"
        title="Ethics & Research Committee"
        subtitle="Fostering responsible, ethical, and innovative pharmaceutical research."
      />
      <section className="py-16 bg-white">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div>
            <h2 className="text-3xl font-bold mb-4" style={{ fontFamily: 'Georgia, serif', color: '#27442B' }}>
              Research Governance &amp; Ethical Standards
            </h2>
            <p className="text-gray-600 leading-relaxed mb-6">
              The Institutional Ethics &amp; Research Committee oversees all scientific investigations,
              formulation studies, and pharmacological training conducted at GTN College of Pharmacy,
              ensuring adherence to national ethical and regulatory standards.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {responsibilities.map((item) => (
                <div key={item} className="flex items-start gap-3 p-4 rounded-xl bg-[#CBE0B9]/40 border border-gray-100">
                  <CheckCircle2 size={18} style={{ color: '#567A5A' }} className="flex-shrink-0 mt-0.5" />
                  <span className="text-sm text-gray-700 leading-relaxed">{item}</span>
                </div>
              ))}
            </div>
          </div>

          <div>
            <h3 className="text-2xl font-bold mb-5" style={{ fontFamily: 'Georgia, serif', color: '#27442B' }}>
              Committee Composition
            </h3>
            <CommitteeMembersTable members={members} />
          </div>

          <CommitteeContactBox
            helpline="+91 7904459991"
            email="gtnpharmacy2024@gmail.com"
            note="Faculty and students may submit research proposals or ethical clearance requests to the Member Secretary in the Department of Pharmacology."
          />
        </div>
      </section>
    </div>
  )
}
