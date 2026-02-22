export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center overflow-hidden bg-navy-dark geo-grid">

      {/* Ambient gradient blobs */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/4 right-1/3 w-[500px] h-[500px] bg-brand-purple/10 rounded-full blur-[120px] animate-float-slow" />
        <div className="absolute bottom-1/4 left-1/3 w-[400px] h-[400px] bg-brand-teal/6 rounded-full blur-[100px] animate-float-r" />
      </div>

      {/* Geometric floating shapes */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {/* Large ring - top right */}
        <div className="absolute -top-32 -right-32 w-[500px] h-[500px] rounded-full border border-brand-purple/15 animate-float-slow" />
        <div className="absolute -top-16 -right-16 w-[300px] h-[300px] rounded-full border border-brand-teal/10 animate-float" />

        {/* Diamond shapes */}
        <div className="absolute top-1/3 -left-8 w-20 h-20 border-2 border-brand-purple/25 rotate-45 animate-float-r" />
        <div className="absolute bottom-1/4 -right-4 w-14 h-14 border border-brand-teal/20 rotate-45 animate-float" />

        {/* Tiny accent dots */}
        <div className="absolute top-2/5 right-1/4 w-2 h-2 rounded-full bg-brand-teal/60 animate-float" />
        <div className="absolute top-3/5 left-1/5 w-2.5 h-2.5 rounded-full bg-brand-purple/50 animate-float-r" />
        <div className="absolute bottom-1/3 right-1/3 w-1.5 h-1.5 rounded-full bg-brand-teal/40 animate-float-slow" />

        {/* Corner grid accent */}
        <div className="absolute bottom-0 left-0 w-64 h-64 opacity-20"
          style={{
            backgroundImage: 'radial-gradient(rgba(20,184,166,0.5) 1px, transparent 1px)',
            backgroundSize: '24px 24px',
            maskImage: 'radial-gradient(ellipse at bottom left, black, transparent 70%)',
          }}
        />
        <div className="absolute top-0 right-0 w-64 h-64 opacity-20"
          style={{
            backgroundImage: 'radial-gradient(rgba(107,33,168,0.5) 1px, transparent 1px)',
            backgroundSize: '24px 24px',
            maskImage: 'radial-gradient(ellipse at top right, black, transparent 70%)',
          }}
        />
      </div>

      {/* Main content */}
      <div className="relative z-10 max-w-7xl mx-auto px-5 md:px-10 pt-32 pb-20 w-full">
        <div className="max-w-3xl">

          {/* Badge */}
          <div className="inline-flex items-center gap-2.5 bg-brand-purple/15 border border-brand-purple/30 backdrop-blur-sm rounded-full px-5 py-2 mb-10 animate-fade-up">
            <span className="w-2 h-2 rounded-full bg-brand-teal animate-pulse" />
            <span className="text-brand-teal text-sm font-semibold tracking-wide">חינמי לגמרי &bull; ללא הרשמה &bull; ללא הגבלה</span>
          </div>

          {/* Headline */}
          <h1 className="font-frank font-black text-5xl md:text-7xl lg:text-8xl leading-[1.1] mb-8 text-white animate-fade-up anim-delay-100">
            צרו קודי{' '}
            <span className="gradient-text">QR</span>
            <br />
            <span className="text-white/90">מקצועיים</span>
            <br />
            <span className="text-white/60 text-4xl md:text-5xl lg:text-6xl font-bold">בשניות</span>
          </h1>

          {/* Subtitle */}
          <p className="text-white/55 text-xl md:text-2xl leading-relaxed mb-12 font-light max-w-2xl animate-fade-up anim-delay-200">
            הכלי החינמי של{' '}
            <span className="text-white/80 font-medium">שירדן שיווק דיגיטלי</span>
            {' '}ליצירת קודי QR מהירים ויעילים לכל מטרה עסקית. ממשק פשוט, תוצאה מקצועית.
          </p>

          {/* CTA row */}
          <div className="flex flex-wrap gap-4 animate-fade-up anim-delay-300">
            <a
              href="#generator"
              className="btn-primary px-9 py-4 text-lg rounded-xl inline-flex items-center gap-3"
            >
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                <rect x="2" y="2" width="7" height="7" rx="1" />
                <rect x="15" y="2" width="7" height="7" rx="1" />
                <rect x="2" y="15" width="7" height="7" rx="1" />
                <path d="M4 4h3v3H4zM17 4h3v3h-3zM4 17h3v3H4z" fill="currentColor" stroke="none" />
                <path d="M17 17h2v2h-2zM15 15h2v2h-2z" fill="currentColor" stroke="none" />
              </svg>
              צרו קוד QR עכשיו
            </a>
            <a
              href="#features"
              className="px-9 py-4 text-lg rounded-xl inline-flex items-center gap-2 border border-white/15 text-white/70 hover:text-white hover:border-white/30 transition-all duration-300 backdrop-blur-sm"
            >
              למדו עוד
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path strokeLinecap="round" d="M19 12H5M12 5l7 7-7 7" />
              </svg>
            </a>
          </div>

          {/* Social proof row */}
          <div className="flex flex-wrap items-center gap-6 mt-14 animate-fade-up anim-delay-400">
            {[
              { icon: '✓', label: 'ללא שמירת מידע' },
              { icon: '✓', label: 'PNG באיכות גבוהה' },
              { icon: '✓', label: 'פועל על כל מכשיר' },
            ].map((item) => (
              <div key={item.label} className="flex items-center gap-2 text-white/40 text-sm">
                <span className="text-brand-teal font-bold">{item.icon}</span>
                {item.label}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom fade */}
      <div className="absolute bottom-0 inset-x-0 h-40 bg-gradient-to-t from-navy-dark to-transparent pointer-events-none" />
    </section>
  )
}
