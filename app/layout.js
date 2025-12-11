export const metadata = {
  title: 'Rich Dad Poor Dad - हिंदी सारांश',
  description: 'रॉबर्ट कियोसाकी की प्रसिद्ध पुस्तक "Rich Dad Poor Dad" का विस्तृत हिंदी सारांश',
}

export default function RootLayout({ children }) {
  return (
    <html lang="hi">
      <body style={{ margin: 0, fontFamily: 'system-ui, -apple-system, sans-serif' }}>
        {children}
      </body>
    </html>
  )
}
