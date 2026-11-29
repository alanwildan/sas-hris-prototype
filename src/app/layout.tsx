import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'SAS People — HRIS',
  description: 'Prototype sistem informasi SDM PT Samudra Arunika Shipping'
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="id"><body>{children}</body></html>;
}
