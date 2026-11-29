import { Quote, Building2, Award } from 'lucide-react'

const leaders = [
  {
    name: 'Ln. Dr. K. Rethinam, MJF',
    role: 'Executive Chairman / Secretary & Correspondent',
    photo: 'https://www.gtnartscollege.ac.in/images/team-member/secretary.jpg',
    fallback: '/images/image_3.webp',
    message:
      'We focus on grooming young minds and hearts as the pillars of advancement of the nation. We strive hard to maintain the highest academic standards incorporated with discipline, providing students with all the necessary knowledge and skills to uphold their duties as healthcare professionals.',
  },
  {
    name: 'Mr. R. Durai',
    role: 'Trustee & Director',
    photo: 'https://www.gtnartscollege.ac.in/images/team-member/director.jpg',
    fallback: '/images/image_4.webp',
    message:
      'Guided by the vision of our founders, the G.T.N. Group of Institutions continues to expand into vital healthcare disciplines. With GTN College of Pharmacy, we bring world-class pharmaceutical education, modern laboratories, and affordable quality learning to aspiring students.',
  },
]

export default function LeadershipSection() {
  return (
    <section id="leadership" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Heading */}
        <div className="text-center mb-14">
          <span
            className="inline-block text-xs font-bold tracking-widest uppercase px-3 py-1 rounded-full mb-4"
            style={{ backgroundColor: '#9EBC82', color: '#27442B' }}
          >
            Our Trust &amp; Leadership
          </span>
          <h2
            className="text-3xl sm:text-4xl font-bold mb-4"
            style={{ fontFamily: 'Georgia, serif', color: '#27442B' }}
          >
            G.T. Narayanaswamy Naidu Charitable Trust
          </h2>
          <p className="text-gray-600 max-w-3xl mx-auto text-base leading-relaxed">
            Formed in August 1963 by Mr. N. Soundarajan, Mr. S. Devaraj, and Mr. N. Vinothan in memory of the
            philanthropic industrialist late G.T. Narayanaswamy Naidu, the Trust founded the G.T.N. Group of
            Institutions in 1964—spanning Arts &amp; Science (NAAC A++), Engineering, Nursing, Naturopathy &amp;
            Yogic Science, Law, Agriculture, Paramedical, and Pharmacy.
          </p>
        </div>

        {/* Leadership Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
          {leaders.map((leader) => (
            <div
              key={leader.name}
              className="bg-[#CBE0B9] rounded-2xl p-6 sm:p-8 border border-gray-100 shadow-md hover:shadow-xl transition-all duration-300 flex flex-col sm:flex-row gap-6 items-center sm:items-start"
            >
              <div className="w-32 h-36 sm:w-36 sm:h-44 rounded-xl overflow-hidden flex-shrink-0 shadow-md bg-[#27442B]">
                <img
                  src={leader.photo}
                  alt={leader.name}
                  className="w-full h-full object-cover object-top"
                  onError={(e) => {
                    e.currentTarget.src = leader.fallback
                  }}
                />
              </div>
              <div className="flex-1 text-center sm:text-left">
                <h3
                  className="text-xl font-bold mb-1"
                  style={{ fontFamily: 'Georgia, serif', color: '#27442B' }}
                >
                  {leader.name}
                </h3>
                <p className="text-xs font-semibold uppercase tracking-wider mb-3" style={{ color: '#567A5A' }}>
                  {leader.role}
                </p>
                <div className="relative">
                  <Quote size={18} className="text-[#567A5A] mb-1 mx-auto sm:mx-0 opacity-70" />
                  <p className="text-gray-600 text-sm leading-relaxed italic">
                    "{leader.message}"
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Sister Institutions Strip */}
        <div
          className="rounded-2xl p-6 sm:p-8 text-white flex flex-col md:flex-row items-center justify-between gap-6"
          style={{ backgroundColor: '#27442B' }}
        >
          <div className="flex items-start gap-4">
            <Building2 size={36} className="flex-shrink-0 text-[#567A5A]" />
            <div>
              <h4 className="font-bold text-lg mb-1">G.T.N. Group of Institutions, Dindigul</h4>
              <p className="text-white/80 text-sm">
                Over 60 years of educational legacy across Arts, Engineering, Nursing, Naturopathy &amp; Yoga,
                Law, Paramedical, Agriculture, and Pharmacy on an evergreen campus at Old Karur Road, Dindigul.
              </p>
            </div>
          </div>
          <div className="flex items-center gap-2 bg-white/10 px-4 py-2 rounded-xl flex-shrink-0">
            <Award size={20} className="text-[#567A5A]" />
            <span className="text-sm font-semibold whitespace-nowrap">Est. 1964</span>
          </div>
        </div>
      </div>
    </section>
  )
}
