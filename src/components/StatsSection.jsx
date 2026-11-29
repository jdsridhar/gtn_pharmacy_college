const stats = [
  { value: '100', label: 'B.Pharm Seats' },
  { value: '60', label: 'D.Pharm Seats' },
  { value: '2026–27', label: 'Inaugural Batch' },
  { value: 'PCI', label: 'Approved Institution' },
]

export default function StatsSection() {
  return (
    <section className="py-12 px-4">
      <div className="max-w-5xl mx-auto">
        <div
          className="rounded-2xl p-8 sm:p-12"
          style={{ backgroundColor: '#27442B' }}
        >
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 text-center text-white">
            {stats.map((stat, i) => (
              <div key={i} className="flex flex-col gap-2">
                <span
                  className="text-3xl sm:text-4xl font-bold"
                  style={{ color: '#567A5A', fontFamily: 'Georgia, serif' }}
                >
                  {stat.value}
                </span>
                <span className="text-sm sm:text-base text-white/80 font-medium">{stat.label}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
