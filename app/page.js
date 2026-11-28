import Link from 'next/link';
export default function Home() {
  return (
    <section className="hero">
      <div className="hero-c">
        <p>Three generations of the Nencioni family, organic farming since 1997. Wine and extra virgin olive oil made from our own grapes and olives, in the heart of the Chianti hills.</p>
        <div className="row"><Link href="/story" className="hb">Discover More</Link><Link href="/shop" className="hb">Shop</Link></div>
      </div>
    </section>
  );
}
