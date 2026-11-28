// Catalogue from the client PDF. Prices in euro cents. Wines are assumed 75 cl: confirm with the client.
const W = (c, slug, name, sub, price) => ({ slug, name, sub, category: c, desc: `${sub}. Certified organic.`, variants: [{ label: '75 cl', price, stock: 100 }] });
const V = (arr) => arr.map(([label, price]) => ({ label, price, stock: 100 }));
const S = (slug, name, olive) => ({ slug, name, sub: `100% ${olive} · single varietal`, category: 'single', desc: `Single-varietal extra virgin olive oil made exclusively from ${olive} olives. Organic.`, variants: V([['100 ml', 850], ['500 ml', 2800]]) });
export const products = [
  W('red', 'sole', 'Sole', 'IGT Toscano Sangiovese 2023', 1000),
  W('red', 'saturno', 'Saturno', 'Chianti DOCG 2021', 800),
  W('red', 'plutone', 'Plutone', 'IGT Toscano Rosso 2023', 1300),
  W('white', 'luna', 'Luna', 'IGT Toscano Bianco 2024', 650),
  W('rose', 'venere', 'Venere', 'IGT Toscano Rosato 2024', 650),
  W('rose', 'stella-nova', 'Stella Nova', 'Spumante Rosé', 1300),
  { slug: 'oro', name: 'Oro', sub: 'Blend extra virgin olive oil', category: 'oil', desc: 'Moraiolo, Frantoio and Leccino olives from our Chianti groves, pressed in our own oil mill. Certified organic.', variants: V([['250 ml', 700], ['500 ml', 1200], ['750 ml', 1600], ['1 L', 2000], ['2 L', 4000], ['3 L', 5900], ['5 L', 9500]]) },
  S('giada', 'Giada', 'Leccino'), S('ambra', 'Ambra', 'Moraiolo'), S('rodio', 'Rodio', 'Frantoio'),
  { slug: 'herbs-spice-citrus', name: 'Herbs, spice & citrus', sub: 'Basil, ginger, hot chili, lemon, orange, rosemary', category: 'flav', desc: 'Flavoured extra virgin olive oil. Choose your flavour in the order notes.', variants: V([['100 ml', 750], ['250 ml', 1500], ['500 ml', 2500]]) },
  { slug: 'porcini-truffle', name: 'Porcini & truffle', sub: 'Flavoured extra virgin olive oil', category: 'flav', desc: 'Flavoured extra virgin olive oil with porcini mushrooms or truffle.', variants: V([['100 ml', 850], ['250 ml', 1600], ['500 ml', 2800]]) },
  W('more', 'marte', 'Marte', 'Vin Santo del Chianti 2015', 2600),
  { slug: 'mosto-cotto', name: 'Mosto Cotto', sub: 'Cooked grape must syrup', category: 'more', desc: 'A traditional Italian specialty made by slowly simmering fresh grape must into a rich, naturally sweet syrup.', variants: V([['Bottle', 1300]]) },
  { slug: 'grape-jam', name: 'Grape Jam', sub: 'Traditional grape preserve', category: 'more', desc: 'A traditional Italian preserve made from ripe grapes, naturally sweet with delicate fruity notes.', variants: V([['Jar', 650]]) },
];
