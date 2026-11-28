import Link from 'next/link';
export const metadata = { title: 'Our story – Poggio a’ Monti' };
export default function Story() {
  return (
    <section className="wrap">
      <h1 className="serif mega">Poggio a’Monti</h1>
      <div className="g3">
        <div className="sm2">
          <p>The passion for agriculture has belonged to the Nencioni family for generations.</p>
          <p>The family-run Poggio a’Monti farm was established in the heart of the Tuscan Chianti hills around 1970.</p>
          <p>Specializing immediately in the cultivation of vines and olives, the farm stands out for the transformation in its cellars of its own grapes only.</p>
          <p>The same passion for quality that derives from the control of the transformation led in 2003 to the creation of a company oil mill, which is also placed at the service of other companies in the area.</p>
        </div>
        <div className="ph arch tall" />
        <div className="sm2">
          <h2 className="serif">Our story</h2><hr className="rule" />
          <p>Since the 1970s the company has constantly expanded to the current consistency of about 18 hectares of vineyards with the prevalent Chianti DOCG denomination, and about 4000 olive trees with typical varieties of the Tuscan hills such as: leccino del corno, frantoio, moraiolo.</p>
          <Link href="/shop" className="btn">Go to the shop</Link>
        </div>
      </div>
    </section>
  );
}
