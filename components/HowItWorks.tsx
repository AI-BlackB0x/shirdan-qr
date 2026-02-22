const steps = [
  {
    num: '01',
    title: 'הזינו קישור',
    description: 'הכניסו את כתובת האתר, הדף, או כל URL שברצונכם להפוך לקוד QR בשדה הייעודי.',
    icon: (
      <svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M10 13a5 5 0 007.54.54l3-3a5 5 0 00-7.07-7.07l-1.72 1.71" />
        <path d="M14 11a5 5 0 00-7.54-.54l-3 3a5 5 0 007.07 7.07l1.71-1.71" />
      </svg>
    ),
  },
  {
    num: '02',
    title: 'לחצו יצירה',
    description: 'לחצו על כפתור "צרו קוד QR" וקבלו את הקוד שלכם תוך פחות משנייה, מוכן לשימוש.',
    icon: (
      <svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" />
      </svg>
    ),
  },
  {
    num: '03',
    title: 'הורידו ושתפו',
    description: 'הורידו קובץ PNG באיכות גבוהה ושתפו אותו על גבי כרטיסי ביקור, חנות, מודעות ועוד.',
    icon: (
      <svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4" />
        <polyline points="7 10 12 15 17 10" />
        <line x1="12" y1="15" x2="12" y2="3" />
      </svg>
    ),
  },
]

export default function HowItWorks() {
  return (
    <section id="how-it-works" className="section-pad bg-navy-dark relative overflow-hidden">

      {/* Background */}
      <div className="absolute inset-0 geo-grid opacity-30" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] bg-brand-purple/5 rounded-full blur-[150px] pointer-events-none" />

      {/* Decorative corner rings */}
      <div className="absolute top-0 left-0 w-48 h-48 rounded-full border border-brand-teal/8 -translate-x-1/2 -translate-y-1/2" />
      <div className="absolute bottom-0 right-0 w-64 h-64 rounded-full border border-brand-purple/10 translate-x-1/2 translate-y-1/2" />

      <div className="relative z-10 max-w-7xl mx-auto">

        {/* Header */}
        <div className="text-center mb-20">
          <span className="inline-block text-brand-teal text-xs font-bold tracking-[0.25em] uppercase mb-4 px-4 py-1.5 bg-brand-teal/10 rounded-full border border-brand-teal/20">
            תהליך פשוט
          </span>
          <h2 className="font-frank font-black text-4xl md:text-5xl text-white mb-5">
            שלושה צעדים{' '}
            <span className="gradient-text">ואתם בדרך</span>
          </h2>
          <p className="text-white/45 text-lg max-w-xl mx-auto leading-relaxed">
            יצירת קוד QR מקצועי מעולם לא הייתה קלה ומהירה יותר.
          </p>
        </div>

        {/* Steps */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 relative">

          {/* Connecting line (desktop only) */}
          <div
            className="hidden md:block absolute top-[3.75rem] h-px pointer-events-none"
            style={{
              left: '18%',
              right: '18%',
              background: 'linear-gradient(to left, rgba(20,184,166,0.15), rgba(107,33,168,0.4), rgba(20,184,166,0.15))',
            }}
          />

          {steps.map((step, i) => (
            <div key={i} className="flex flex-col items-center text-center group">

              {/* Icon bubble */}
              <div className="relative mb-8 z-10">
                <div className="w-28 h-28 rounded-3xl bg-navy border border-white/8 flex items-center justify-center text-brand-teal group-hover:border-brand-teal/40 group-hover:shadow-2xl group-hover:shadow-brand-teal/15 transition-all duration-500">
                  {step.icon}
                </div>
                {/* Step number badge */}
                <div className="absolute -top-3 -right-3 w-9 h-9 rounded-full bg-gradient-to-br from-brand-teal to-brand-purple flex items-center justify-center shadow-lg">
                  <span className="text-white text-xs font-black tracking-tight">{step.num}</span>
                </div>
              </div>

              <h3 className="font-frank font-bold text-2xl text-white mb-4">{step.title}</h3>
              <p className="text-white/45 leading-relaxed max-w-xs text-[0.95rem]">{step.description}</p>

              {/* Arrow (between steps, desktop) */}
              {i < 2 && (
                <div className="hidden md:block absolute" style={{ top: '3.2rem', right: i === 0 ? '33.33%' : '66.66%', transform: 'translateX(50%)' }}>
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="text-center mt-16">
          <a
            href="#generator"
            className="btn-primary inline-flex items-center gap-3 px-10 py-4 text-lg rounded-xl"
          >
            נסו עכשיו, בחינם
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
              <path strokeLinecap="round" d="M19 12H5M12 5l7 7-7 7" />
            </svg>
          </a>
        </div>
      </div>
    </section>
  )
}
