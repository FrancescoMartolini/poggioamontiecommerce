import Link from 'next/link';
import DiscoverLink from '@/components/DiscoverLink';
import { getT } from '@/lib/i18n';
export default async function Home() {
  const { t } = await getT();
  return (
    <section className="hero">
      <div className="hero-c">
        <p>{t('home.text')}</p>
        <div className="row"><DiscoverLink href="/story" className="hb">{t('home.discover')}</DiscoverLink><Link href="/shop" className="hb">{t('home.shop')}</Link></div>
      </div>
    </section>
  );
}
