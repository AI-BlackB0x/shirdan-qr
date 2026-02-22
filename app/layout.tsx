import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'יוצר קודי QR חינמי | שירדן שיווק דיגיטלי',
  description: 'צרו קודי QR חינמיים ומקצועיים בשניות. ללא הרשמה, ללא תשלום, ללא מגבלות. הכלי המוביל לשיווק דיגיטלי.',
  keywords: 'קוד QR, יצירת QR, QR חינמי, שיווק דיגיטלי, שירדן',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="he" dir="rtl">
      <body className="font-heebo antialiased">
        {children}
      </body>
    </html>
  )
}
