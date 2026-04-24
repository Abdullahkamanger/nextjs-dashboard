
import '@/app/ui/global.css';
import { inter } from '@/app/ui/fonts'
// import { Inter } from 'next/dist/compiled/@next/font/dist/google';

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={` ${inter.className} antialiased`}>{children}</body>
    </html> 
  );
}
