const features = [
  {
    icon: (
      <svg width="34" height="34" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="12" r="9" />
        <path d="M14.5 9a2.5 2.5 0 00-5 0v1a2.5 2.5 0 005 0" />
        <path d="M12 10v4M10 14h4" />
      </svg>
    ),
    tag: '100% חינמי',
    title: 'חינמי לגמרי',
    description: 'אין תשלום, אין מגבלות כמות, אין כרטיסי אשראי. יצירת קודי QR ללא עלות לנצח.',
    accent: 'teal',
    stat: '∞ קודים',
    statLabel: 'ללא הגבלה',
  },
  {
    icon: (
      <svg width="34" height="34" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z" />
      </svg>
    ),
    tag: 'שנייה אחת',
    title: 'מהיר ופשוט',
    description: 'ממשק אינטואיטיבי שמאפשר יצירת קוד QR איכותי בפחות מ-3 שניות. ללא עקומת למידה.',
    accent: 'purple',
    stat: '<3 שנ׳',
    statLabel: 'זמן יצירה',
  },
  {
    icon: (
      <svg width="34" height="34" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
        <path d="M9 12l2 2 4-4" />
      </svg>
    ),
    tag: 'פרטיות מלאה',
    title: 'ללא הרשמה',
    description: 'לא נשמר מידע אישי. לא נדרשים פרטים. פותחים, מזינים קישור, יוצרים ומורידים.',
    accent: 'teal',
    stat: '0 פרטים',
    statLabel: 'נשמרים אצלנו',
  },
]

export default function Features() {
  return (
    <section id="features" className="section-pad bg-navy relative">

      {/* Top divider */}
      <div className="absolute top-0 inset-x-0 h-px"
        style={{ background: 'linear-gradient(to left, transparent, rgba(107,33,168,0.5), transparent)' }}
      />

      {/* Background texture */}
      <div className="absolute inset-0 geo-grid opacity-40" />

      <div className="relative z-10 max-w-7xl mx-auto">

        {/* Section header */}
        <div className="text-center mb-16">
          <span className="inline-block text-brand-teal text-xs font-bold tracking-[0.25em] uppercase mb-4 px-4 py-1.5 bg-brand-teal/10 rounded-full border border-brand-teal/20">
            למה שירדן?
          </span>
          <h2 className="font-frank font-black text-4xl md:text-5xl text-white mb-5">
            הכלי הכי{' '}
            <span className="gradient-text">חכם ופשוט</span>
          </h2>
          <p className="text-white/45 text-lg max-w-xl mx-auto leading-relaxed">
            בנינו את הכלי שהיינו רוצים להשתמש בו. פשוט, מהיר ומקצועי.
          </p>
        </div>

        {/* Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {features.map((f, i) => (
            <div
              key={i}
              className="gradient-border-card card-hover bg-navy-dark p-8 group cursor-default"
            >
              {/* Top row: icon + stat */}
              <div className="flex items-start justify-between mb-7">
                <div className={`w-16 h-16 rounded-2xl flex items-center justify-center transition-all duration-300 ${
                  f.accent === 'teal'
                    ? 'bg-brand-teal/10 text-brand-teal group-hover:bg-brand-teal/20 group-hover:shadow-lg group-hover:shadow-brand-teal/20'
                    : 'bg-brand-purple/15 text-brand-purple-light group-hover:bg-brand-purple/25 group-hover:shadow-lg group-hover:shadow-brand-purple/20'
                }`}>
                  {f.icon}
                </div>
                <div className="text-left">
                  <div className={`font-frank font-black text-2xl ${
                    f.accent === 'teal' ? 'text-brand-teal' : 'text-brand-purple-light'
                  }`}>
                    {f.stat}
                  </div>
                  <div className="text-white/30 text-xs">{f.statLabel}</div>
                </div>
              </div>

              {/* Tag */}
              <div className={`inline-block text-xs font-semibold px-3 py-1 rounded-full mb-4 ${
                f.accent === 'teal'
                  ? 'bg-brand-teal/10 text-brand-teal border border-brand-teal/20'
                  : 'bg-brand-purple/15 text-brand-purple-light border border-brand-purple/25'
              }`}>
                {f.tag}
              </div>

              <h3 className="font-frank font-bold text-2xl text-white mb-3">{f.title}</h3>
              <p className="text-white/45 leading-relaxed text-[0.95rem]">{f.description}</p>

              {/* Bottom progress bar */}
              <div className="mt-8 h-px bg-white/5 relative overflow-hidden rounded-full">
                <div
                  className={`absolute inset-y-0 right-0 w-0 group-hover:w-full transition-all duration-700 rounded-full ${
                    f.accent === 'teal' ? 'bg-brand-teal/50' : 'bg-brand-purple-light/50'
                  }`}
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
