export const metadata = { title: 'Activities – Poggio a’ Monti' };
const WA = 'https://wa.me/393473156303';
const A = [
  ['Visita al frantoio e degustazione d’olio', 'Visitate il frantoio in funzione e assaggiate fino a dodici oli, dalle nostre miscele agli oli monovarietali e aromatizzati. Accogliamo volentieri ospiti celiaci e vegani.', '30 € a persona', 'Prenota su WhatsApp'],
  ['Frantoio, vino e olio', 'Alla visita del frantoio si aggiunge una degustazione guidata dei vini del podere, IGT Toscano. Fino a dodici oli e sei vini.', '35 € a persona', 'Prenota su WhatsApp'],
  ['Frantoio, vino e olio con pranzo leggero', 'L’esperienza completa: la degustazione di vino e olio, poi un pranzo leggero con piatti toscani e i prodotti del podere.', '45 € a persona', 'Prenota su WhatsApp'],
  ['Visita al punto vendita', 'Scoprite e assaggiate tutti gli oli, i vini e i condimenti del podere, senza prenotare una visita.', '', 'Chiedi su WhatsApp'],
];
export default function Activities() {
  return (
    <section className="wrap">
      <div className="center"><h1 className="serif big">Activities</h1><p>Tastings, farm visits and lunch in the Chianti hills.</p></div>
      <div className="grid4 act">
        {A.map(([t, d, p, b]) => (
          <div key={t}><div className="ph wide" /><h3 className="serif">{t}</h3><p className="sm">{d}</p><div className="price">{p || '\u00a0'}</div><a className="bo" href={WA} target="_blank" rel="noopener">{b}</a></div>
        ))}
      </div>
    </section>
  );
}
