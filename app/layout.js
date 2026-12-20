import './globals.css';

export const metadata = {
  title: 'Gold Bar Calculator',
  description: 'Cash değerlerini Gold Bar (M) cinsinden hesapla.'
};

export default function RootLayout({ children }) {
  return (
    <html lang="tr">
      <body>{children}</body>
    </html>
  );
}
