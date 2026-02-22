export default function Footer() {
  const links = {
    שירות: [
      { label: 'יצירת QR', href: '#generator' },
      { label: 'תכונות', href: '#features' },
      { label: 'איך זה עובד', href: '#how-it-works' },
    ],
    חברה: [
      { label: 'אודות שירדן', href: '#' },
      { label: 'צרו קשר', href: '#' },
      { label: 'בלוג', href: '#' },
    ],
    משפטי: [
      { label: 'מדיניות פרטיות', href: '#' },
      { label: 'תנאי שימוש', href: '#' },
    ],
  }

  return (
    <footer className="bg-navy-dark border-t border-white/5 pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-5 md:px-10">

        {/* Top row */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 pb-12 border-b border-white/5">

          {/* Brand column */}
          <div className="md:col-span-1">
            <div className="flex items-center gap-3 mb-5">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-brand-purple to-brand-teal flex items-center justify-center shadow-lg shadow-brand-purple/30 flex-shrink-0">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round">
                  <rect x="2" y="2" width="7" height="7" rx="1" />
                  <rect x="15" y="2" width="7" height="7" rx="1" />
                  <rect x="2" y="15" width="7" height="7" rx="1" />
                  <path d="M4 4h3v3H4zM17 4h3v3h-3zM4 17h3v3H4z" fill="white" stroke="none" />
                  <path d="M17 17h2v2h-2z" fill="white" stroke="none" />
                </svg>
              </div>
              <div>
                <span className="font-frank font-bold text-xl gradient-text block">שירדן</span>
                <span className="text-white/35 text-xs">שיווק דיגיטלי</span>
              </div>
            </div>
            <p className="text-white/35 text-sm leading-relaxed mb-6">
              כלי חינמי ליצירת קודי QR מקצועיים לעסקים ישראלים. פשוט, מהיר, ובלי עלויות.
            </p>
            {/* Social stub */}
            <div className="flex gap-3">
              {['facebook', 'instagram', 'linkedin'].map(s => (
                <a key={s} href="#"
                  className="w-9 h-9 rounded-lg border border-white/10 flex items-center justify-center text-white/30 hover:text-brand-teal hover:border-brand-teal/40 transition-all duration-200">
                  <span className="text-xs font-bold uppercase">{s[0]}</span>
                </a>
              ))}
            </div>
          </div>

          {/* Link columns */}
          {Object.entries(links).map(([cat, items]) => (
            <div key={cat}>
              <h4 className="font-frank font-bold text-white text-base mb-5">{cat}</h4>
              <ul className="space-y-3">
                {items.map(item => (
                  <li key={item.label}>
                    <a href={item.href}
                      className="text-white/40 hover:text-brand-teal text-sm transition-colors duration-200">
                      {item.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-white/25 text-sm">
            © {new Date().getFullYear()} שירדן שיווק דיגיטלי. כל הזכויות שמורות.
          </p>
          <div className="flex items-center gap-2 text-white/20 text-xs">
            <span className="w-1.5 h-1.5 rounded-full bg-brand-teal/60 animate-pulse" />
            כל הקודים נוצרים בדפדפן שלכם בלבד
          </div>
        </div>
      </div>
    </footer>
  )
}
