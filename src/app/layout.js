import "./globals.css";

export const metadata = {
  title: "SS by lia — SafeSpace, Ruang Aman untuk Bercerita",
  description:
    "SafeSpace – Ruang aman untuk bercerita. Platform psikoedukasi pertemanan sehat remaja SMA/SMK dengan sistem Bimbingan Konseling (BK) terintegrasi.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="id">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="min-h-screen bg-slate-50 font-sans text-slate-800">
        {children}
      </body>
    </html>
  );
}
