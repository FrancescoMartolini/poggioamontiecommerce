import './globals.css';
import CartProvider from '@/components/CartProvider';
import Nav from '@/components/Nav';
export const metadata = { title: 'Poggio a’ Monti – Organic wine & olive oil', description: 'Organic Chianti wine and extra virgin olive oil from the Nencioni family farm.' };
export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head><link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@400;500&family=Work+Sans:wght@400;500;700&display=swap" /></head>
      <body><CartProvider><Nav /><main>{children}</main></CartProvider></body>
    </html>
  );
}
