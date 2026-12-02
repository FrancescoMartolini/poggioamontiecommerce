import './globals.css';
import CartProvider from '@/components/CartProvider';
import LangProvider from '@/components/LangProvider';
import Nav from '@/components/Nav';
import Footer from '@/components/Footer';
import { getLang } from '@/lib/i18n';
export const metadata = { title: 'Poggio a’ Monti – Organic wine & olive oil', description: 'Organic Chianti wine and extra virgin olive oil from the Nencioni family farm.' };
export default async function RootLayout({ children }) {
  const lang = await getLang();
  return (
    <html lang={lang}>
      <head><link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@400;500&family=Work+Sans:wght@400;500;700&display=swap" /></head>
      <body><LangProvider lang={lang}><CartProvider><Nav /><main>{children}</main><Footer /></CartProvider></LangProvider></body>
    </html>
  );
}
