'use client'

import { useState, useRef, useCallback } from 'react'
import QRCode from 'qrcode'

type QRColor = { name: string; dark: string; light: string; label: string }

const COLOR_PRESETS: QRColor[] = [
  { name: 'navy',   dark: '#1a1a4e', light: '#ffffff', label: 'נייבי' },
  { name: 'teal',   dark: '#0d9488', light: '#f0fdfa', label: 'ירקרק' },
  { name: 'purple', dark: '#4c1d95', light: '#faf5ff', label: 'סגול' },
  { name: 'dark',   dark: '#111827', light: '#f9fafb', label: 'שחור' },
]

export default function QRGenerator() {
  const [url, setUrl] = useState('')
  const [isGenerated, setIsGenerated] = useState(false)
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState('')
  const [selectedColor, setSelectedColor] = useState<QRColor>(COLOR_PRESETS[0])
  const canvasRef = useRef<HTMLCanvasElement>(null)

  const normalizeUrl = (raw: string) => {
    const trimmed = raw.trim()
    if (!trimmed) return ''
    if (trimmed.startsWith('http://') || trimmed.startsWith('https://')) return trimmed
    return 'https://' + trimmed
  }

  const generateQR = useCallback(async () => {
    const processed = normalizeUrl(url)
    if (!processed) {
      setError('אנא הכניסו כתובת URL לפני יצירת הקוד')
      return
    }
    setError('')
    setIsLoading(true)

    try {
      if (canvasRef.current) {
        await QRCode.toCanvas(canvasRef.current, processed, {
          width: 300,
          margin: 3,
          errorCorrectionLevel: 'H',
          color: {
            dark: selectedColor.dark,
            light: selectedColor.light,
          },
        })
        setIsGenerated(true)
      }
    } catch {
      setError('שגיאה ביצירת קוד QR. בדקו את הקישור ונסו שוב.')
    } finally {
      setIsLoading(false)
    }
  }, [url, selectedColor])

  const downloadQR = () => {
    if (!canvasRef.current) return
    const link = document.createElement('a')
    link.download = 'qr-shirdan.png'
    link.href = canvasRef.current.toDataURL('image/png')
    link.click()
  }

  const reset = () => {
    setUrl('')
    setIsGenerated(false)
    setError('')
    if (canvasRef.current) {
      const ctx = canvasRef.current.getContext('2d')
      ctx?.clearRect(0, 0, canvasRef.current.width, canvasRef.current.height)
    }
  }

  return (
    <section id="generator" className="section-pad bg-navy relative overflow-hidden">

      {/* Top divider */}
      <div className="absolute top-0 inset-x-0 h-px"
        style={{ background: 'linear-gradient(to left, transparent, rgba(20,184,166,0.5), transparent)' }}
      />

      {/* Ambients */}
      <div className="absolute top-1/2 left-1/4 -translate-y-1/2 w-80 h-80 bg-brand-teal/5 rounded-full blur-[100px] pointer-events-none" />
      <div className="absolute top-1/2 right-1/4 -translate-y-1/2 w-80 h-80 bg-brand-purple/8 rounded-full blur-[100px] pointer-events-none" />

      <div className="relative z-10 max-w-3xl mx-auto">

        {/* Section header */}
        <div className="text-center mb-12">
          <span className="inline-block text-brand-teal text-xs font-bold tracking-[0.25em] uppercase mb-4 px-4 py-1.5 bg-brand-teal/10 rounded-full border border-brand-teal/20">
            הכלי החינמי
          </span>
          <h2 className="font-frank font-black text-4xl md:text-5xl text-white mb-4">
            צרו את{' '}
            <span className="gradient-text">קוד ה-QR</span>
            {' '}שלכם
          </h2>
          <p className="text-white/45 text-lg leading-relaxed">
            הזינו כל קישור וצרו קוד QR מקצועי להורדה מיידית בחינם
          </p>
        </div>

        {/* Main card */}
        <div className="gradient-border-generator bg-navy-dark p-8 md:p-10">

          {/* URL input */}
          <div className="mb-7">
            <label className="block text-white/60 text-sm font-semibold mb-3 tracking-wide">
              כתובת URL &mdash; אתר, דף, טופס, כל קישור
            </label>
            <div className="relative">
              <span className="absolute top-1/2 -translate-y-1/2 right-4 text-white/25 pointer-events-none">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                  <circle cx="11" cy="11" r="8" /><path d="M21 21l-4.35-4.35" />
                </svg>
              </span>
              <input
                type="text"
                dir="ltr"
                value={url}
                onChange={e => { setUrl(e.target.value); if (error) setError('') }}
                onKeyDown={e => e.key === 'Enter' && generateQR()}
                placeholder="https://example.com"
                className="w-full bg-navy border border-white/10 hover:border-brand-purple/40 focus:border-brand-teal/60 focus:ring-1 focus:ring-brand-teal/20 text-white placeholder-white/20 rounded-xl px-4 pr-12 py-4 text-base outline-none transition-all duration-200 text-left"
              />
            </div>
            {error && (
              <p className="mt-2.5 text-red-400 text-sm flex items-center gap-2">
                <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor">
                  <path fillRule="evenodd" d="M12 2.25c-5.385 0-9.75 4.365-9.75 9.75s4.365 9.75 9.75 9.75 9.75-4.365 9.75-9.75S17.385 2.25 12 2.25zm-1.72 6.97a.75.75 0 10-1.06 1.06L10.94 12l-1.72 1.72a.75.75 0 101.06 1.06L12 13.06l1.72 1.72a.75.75 0 101.06-1.06L13.06 12l1.72-1.72a.75.75 0 10-1.06-1.06L12 10.94l-1.72-1.72z" clipRule="evenodd" />
                </svg>
                {error}
              </p>
            )}
          </div>

          {/* Color picker */}
          <div className="mb-8">
            <label className="block text-white/60 text-sm font-semibold mb-3 tracking-wide">
              צבע הקוד
            </label>
            <div className="flex gap-3 flex-wrap">
              {COLOR_PRESETS.map(preset => (
                <button
                  key={preset.name}
                  onClick={() => setSelectedColor(preset)}
                  className={`flex items-center gap-2.5 px-4 py-2 rounded-lg border text-sm font-medium transition-all duration-200 ${
                    selectedColor.name === preset.name
                      ? 'border-brand-teal text-brand-teal bg-brand-teal/10'
                      : 'border-white/10 text-white/50 hover:border-white/25 hover:text-white/70'
                  }`}
                >
                  <span
                    className="w-4 h-4 rounded-full border border-white/20 flex-shrink-0"
                    style={{ backgroundColor: preset.dark }}
                  />
                  {preset.label}
                </button>
              ))}
            </div>
          </div>

          {/* Generate button */}
          <button
            onClick={generateQR}
            disabled={isLoading || !url.trim()}
            className="w-full btn-primary py-4 text-lg rounded-xl flex items-center justify-center gap-3 disabled:opacity-40 disabled:cursor-not-allowed disabled:hover:transform-none"
          >
            {isLoading ? (
              <>
                <svg className="animate-spin" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                  <path strokeLinecap="round" d="M12 3v1m0 16v1M4.22 4.22l.7.7m12.16 12.16l.7.7M3 12h1m16 0h1M4.22 19.78l.7-.7M18.36 5.64l.7-.7" opacity="0.3" />
                  <path strokeLinecap="round" d="M21 12a9 9 0 11-18 0" />
                </svg>
                יוצר קוד QR...
              </>
            ) : (
              <>
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                  <rect x="2" y="2" width="7" height="7" rx="1" />
                  <rect x="15" y="2" width="7" height="7" rx="1" />
                  <rect x="2" y="15" width="7" height="7" rx="1" />
                  <path d="M4 4h3v3H4zM17 4h3v3h-3zM4 17h3v3H4z" fill="currentColor" stroke="none" />
                  <path d="M15 15h2v2h-2zM19 15h2v2h-2zM15 19h2v2h-2zM19 19h2v2h-2zM17 17h2v2h-2z" fill="currentColor" stroke="none" />
                </svg>
                צרו קוד QR
              </>
            )}
          </button>

          {/* Divider */}
          <div className="my-10 h-px bg-white/6" />

          {/* QR Display area
              ─────────────────────────────────────────────────────────────────
              IMPORTANT: <canvas ref={canvasRef}> must NEVER be conditionally
              rendered. Toggling it in/out of the DOM replaces the underlying
              DOM node, which loses all pixel data and breaks the ref.
              We use a single canvas that is always mounted; only its *wrapper*
              div switches between display:flex and display:none via the
              `hidden` Tailwind class so the canvas element itself is stable.
              ───────────────────────────────────────────────────────────────── */}
          <div className="flex flex-col items-center w-full">

            {/* ── Result panel (always in DOM, visible only when generated) ── */}
            <div className={`flex flex-col items-center ${isGenerated ? '' : 'hidden'}`}>
              <div className="relative inline-block">
                {/* Glow */}
                <div className="absolute -inset-3 bg-gradient-to-br from-brand-teal/20 to-brand-purple/20 rounded-3xl blur-lg" />
                {/* White card */}
                <div className="relative bg-white p-5 rounded-2xl shadow-2xl shadow-navy-dark/80">
                  {/* THE one and only canvas — ref is always attached to this element */}
                  <canvas ref={canvasRef} className="block rounded-lg" />
                </div>
                {/* Corner brackets */}
                {[
                  '-top-2 -right-2 border-t-2 border-r-2 rounded-tr',
                  '-top-2 -left-2 border-t-2 border-l-2 rounded-tl',
                  '-bottom-2 -right-2 border-b-2 border-r-2 rounded-br',
                  '-bottom-2 -left-2 border-b-2 border-l-2 rounded-bl',
                ].map((cls, i) => (
                  <div key={i} className={`absolute w-5 h-5 border-brand-teal ${cls}`} />
                ))}
              </div>

              {/* Action buttons */}
              <div className="flex flex-col sm:flex-row gap-3 mt-8 w-full justify-center">
                <button
                  onClick={downloadQR}
                  className="flex items-center justify-center gap-3 border-2 border-brand-teal text-brand-teal hover:bg-brand-teal hover:text-navy-dark font-bold px-8 py-3.5 rounded-xl text-base transition-all duration-300 hover:shadow-xl hover:shadow-brand-teal/25 hover:-translate-y-0.5"
                >
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
                    <path d="M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4" />
                    <polyline points="7 10 12 15 17 10" />
                    <line x1="12" y1="15" x2="12" y2="3" />
                  </svg>
                  הורד PNG
                </button>
                <button
                  onClick={reset}
                  className="flex items-center justify-center gap-2 border border-white/15 text-white/50 hover:text-white hover:border-white/30 font-medium px-6 py-3.5 rounded-xl text-base transition-all duration-300"
                >
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                    <path d="M3 12a9 9 0 109-9 9.75 9.75 0 00-6.74 2.74L3 8" />
                    <path d="M3 3v5h5" />
                  </svg>
                  אפס
                </button>
              </div>

              <p className="mt-4 text-white/25 text-xs text-center">
                קובץ PNG • רזולוציה גבוהה • מוכן להדפסה
              </p>
            </div>

            {/* ── Placeholder (no canvas here — canvas lives above) ── */}
            {!isGenerated && (
              <div className="flex flex-col items-center py-10">
                <div className="w-44 h-44 rounded-3xl border-2 border-dashed border-white/10 flex items-center justify-center mb-5 relative overflow-hidden">
                  <div className="absolute inset-0 bg-gradient-to-br from-brand-purple/5 to-brand-teal/5" />
                  <svg width="56" height="56" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1" className="text-white/15">
                    <rect x="2" y="2" width="7" height="7" rx="1" />
                    <rect x="15" y="2" width="7" height="7" rx="1" />
                    <rect x="2" y="15" width="7" height="7" rx="1" />
                    <path d="M4 4h3v3H4zM17 4h3v3h-3zM4 17h3v3H4z" fill="currentColor" stroke="none" />
                    <path d="M15 15h2v2h-2zM19 15h2v2h-2zM15 19h2v2h-2zM19 19h2v2h-2zM17 17h2v2h-2z" fill="currentColor" stroke="none" />
                  </svg>
                </div>
                <p className="text-white/20 text-sm">קוד ה-QR שלכם יופיע כאן</p>
              </div>
            )}
          </div>
        </div>

        {/* Bottom note */}
        <p className="text-center text-white/25 text-xs mt-6">
          שירדן שיווק דיגיטלי &bull; הכלי חינמי לחלוטין &bull; אין שמירת נתונים
        </p>
      </div>
    </section>
  )
}
