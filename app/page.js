import Link from 'next/link';
import DiscoverLink from '@/components/DiscoverLink';
export default function Home() {
  return (
    <section className="hero">
      <div className="hero-c">
        <p>Three generations of the Nencioni family, organic farming since 1997. Wine and extra virgin olive oil made from our own grapes and olives, in the heart of the Chianti hills.</p>
        <div className="row"><DiscoverLink href="/story" className="hb">Discover More</DiscoverLink><Link href="/shop" className="hb">Shop</Link></div>
      </div>
    </section>
  );
}
