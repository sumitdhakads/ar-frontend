import './globals.css'

export const metadata = {
  title: 'MindAR Video Demo',
  description: 'AR Image Tracking with MindAR and A-Frame',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <head>
        <meta charSet="utf-8" />
        <script src="https://cdn.jsdelivr.net/npm/aframe@1.2.0/dist/aframe.min.js"></script>
        <script src="https://cdn.jsdelivr.net/npm/mind-ar@1.2.0/dist/mindar-image-aframe.prod.js"></script>
      </head>
      <body>{children}</body>
    </html>
  )
}
