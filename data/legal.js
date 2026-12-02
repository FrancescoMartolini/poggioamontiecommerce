// TEMPLATES: fill the [PLACEHOLDERS] and have them reviewed by a lawyer / accountant before going live.
const OWNER = '[COMPANY NAME], [ADDRESS], VAT [VAT NUMBER]';
export const legal = {
  privacy: {
    en: ['Privacy Policy', [
      ['Data controller', `${OWNER}. Contact: frantoionencioni@gmail.com.`],
      ['What we collect', 'When you order we collect your name, email, phone number, delivery address and order details. Card data is handled only by Stripe and never reaches our servers.'],
      ['Why we use it', 'To process, ship and invoice your order and to comply with tax and accounting law (GDPR art. 6.1.b and 6.1.c). If you write to us by email or WhatsApp we use your message only to reply (legitimate interest).'],
      ['Who receives it', 'Providers acting on our behalf: Stripe (payments), Cloudflare (hosting), MongoDB Atlas (database) and couriers (delivery). We do not sell your data.'],
      ['How long we keep it', 'Order data for 10 years, as required by accounting law. Messages for as long as needed to reply.'],
      ['Your rights', 'You can ask for access, correction, deletion, restriction or portability of your data, and object to its use, by writing to the address above. You can also complain to the Garante per la protezione dei dati personali.'],
    ]],
    it: ['Informativa privacy', [
      ['Titolare del trattamento', `${OWNER}. Contatto: frantoionencioni@gmail.com.`],
      ['Dati raccolti', 'Quando ordini raccogliamo nome, email, telefono, indirizzo di consegna e dettagli dell’ordine. I dati della carta sono gestiti solo da Stripe e non arrivano mai ai nostri server.'],
      ['Finalità', 'Per gestire, spedire e fatturare l’ordine e per rispettare gli obblighi fiscali e contabili (GDPR art. 6.1.b e 6.1.c). Se ci scrivi via email o WhatsApp usiamo il messaggio solo per risponderti (legittimo interesse).'],
      ['Destinatari', 'Fornitori che agiscono per nostro conto: Stripe (pagamenti), Cloudflare (hosting), MongoDB Atlas (database) e corrieri (consegna). I dati non vengono venduti.'],
      ['Conservazione', 'I dati degli ordini per 10 anni, come previsto dalla normativa contabile. I messaggi per il tempo necessario a rispondere.'],
      ['I tuoi diritti', 'Puoi chiedere accesso, rettifica, cancellazione, limitazione o portabilità dei dati e opporti al loro uso scrivendo all’indirizzo sopra. Puoi anche presentare reclamo al Garante per la protezione dei dati personali.'],
    ]],
  },
  cookies: {
    en: ['Cookie Policy', [
      ['What this site stores', 'Only technical items: a “lang” cookie (your language choice), your cart saved in the browser (localStorage) and, for the owner only, a login cookie for the admin area.'],
      ['Analytics and advertising', 'None. For this reason no consent banner is shown. If analytics are added in the future this page and the banner will be updated.'],
      ['Third parties', 'When you pay, Stripe’s pages may set their own cookies (see Stripe’s policy). Fonts are loaded from Google Fonts [or self-hosted: update this line].'],
      ['Manage or delete', 'You can delete cookies and site data from your browser settings at any time. Your cart will be emptied.'],
    ]],
    it: ['Cookie Policy', [
      ['Cosa salva questo sito', 'Solo elementi tecnici: un cookie “lang” (la lingua scelta), il carrello salvato nel browser (localStorage) e, solo per il titolare, un cookie di accesso all’area admin.'],
      ['Statistiche e pubblicità', 'Nessuna. Per questo non viene mostrato alcun banner di consenso. Se in futuro verranno aggiunte statistiche, questa pagina e il banner saranno aggiornati.'],
      ['Terze parti', 'Quando paghi, le pagine di Stripe possono impostare propri cookie (vedi la loro informativa). I caratteri sono caricati da Google Fonts [oppure ospitati in locale: aggiorna questa riga].'],
      ['Gestione e cancellazione', 'Puoi eliminare cookie e dati del sito dalle impostazioni del browser in qualsiasi momento. Il carrello verrà svuotato.'],
    ]],
  },
  terms: {
    en: ['Terms of sale', [
      ['Seller', `${OWNER}. Email frantoionencioni@gmail.com, WhatsApp +39 347 315 6303.`],
      ['Products and prices', 'Prices are in euro and include VAT. Shipping is not included and is calculated based on your order.'],
      ['Orders', 'The contract is concluded when your payment is confirmed. We confirm the order by email.'],
      ['Age', 'Wine and other alcoholic products are sold only to people aged 18 or older. Delivery is made to an adult.'],
      ['Right of withdrawal', 'Consumers may withdraw within 14 days of receiving the goods, except where the law excludes it. Contact us to arrange the return. [Check conditions for opened or perishable products.]'],
      ['Damaged goods', 'If a parcel arrives damaged, write to us with photos as soon as possible. [Set the deadline.]'],
      ['Governing law', 'Italian law applies. Consumers keep the rights granted by the law of their country.'],
    ]],
    it: ['Condizioni di vendita', [
      ['Venditore', `${OWNER}. Email frantoionencioni@gmail.com, WhatsApp +39 347 315 6303.`],
      ['Prodotti e prezzi', 'I prezzi sono in euro e comprensivi di IVA. La spedizione non è inclusa e viene calcolata in base all’ordine.'],
      ['Ordini', 'Il contratto si conclude con la conferma del pagamento. Confermiamo l’ordine via email.'],
      ['Età', 'Vino e altri prodotti alcolici sono venduti solo a maggiorenni. La consegna avviene a una persona adulta.'],
      ['Diritto di recesso', 'I consumatori possono recedere entro 14 giorni dal ricevimento dei prodotti, salvo i casi esclusi dalla legge. Contattaci per organizzare il reso. [Verificare le condizioni per prodotti aperti o deperibili.]'],
      ['Merce danneggiata', 'Se il pacco arriva danneggiato, scrivici con delle foto il prima possibile. [Indicare il termine.]'],
      ['Legge applicabile', 'Si applica la legge italiana. I consumatori mantengono i diritti previsti dalla legge del proprio paese.'],
    ]],
  },
  shipping: {
    en: ['Shipping', [
      ['Cost', 'The shipping cost is calculated based on your order (weight and destination). [Describe how it is shown or communicated.]'],
      ['Where we ship', '[Countries list]. For other destinations, write to us.'],
      ['Delivery times', '[X–Y working days] after the order is confirmed. [Carrier name]'],
      ['Alcohol', 'Shipments of wine outside Italy may be subject to excise rules; we will contact you if anything is needed. Delivery is made to an adult.'],
    ]],
    it: ['Spedizioni', [
      ['Costo', 'Il costo di spedizione viene calcolato in base all’ordine (peso e destinazione). [Indicare come viene mostrato o comunicato.]'],
      ['Dove spediamo', '[Elenco paesi]. Per altre destinazioni scrivici.'],
      ['Tempi di consegna', '[X–Y giorni lavorativi] dalla conferma dell’ordine. [Nome del corriere]'],
      ['Alcolici', 'Le spedizioni di vino fuori dall’Italia possono essere soggette alle norme sulle accise; ti contatteremo se serve qualcosa. La consegna avviene a una persona adulta.'],
    ]],
  },
};
