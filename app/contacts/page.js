export const metadata = { title: 'Contacts – Poggio a’ Monti' };
export default function Contacts() {
  return (
    <section className="wrap">
      <div className="pg contact">
        <div className="ph arch tall" />
        <div>
          <h1 className="serif big">Thank<br />You</h1>
          <h2 className="serif">Contact &amp; Shipment info</h2>
          <p>For any question or order placement:<br />WhatsApp <a className="u" href="https://wa.me/393473156303">+39 347 315 6303</a><br />or <a className="u" href="mailto:frantoionencioni@gmail.com">frantoionencioni@gmail.com</a></p>
          <p>Shipment is calculated based on your order.</p>
          <a className="btn" href="https://www.google.com/maps/search/?api=1&query=Poggio+a+Monti+Nencioni+Chianti" target="_blank" rel="noopener">Find us on Google Maps</a>
        </div>
      </div>
    </section>
  );
}
