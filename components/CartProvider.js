'use client';
import { createContext, useContext, useEffect, useState } from 'react';
const Ctx = createContext(null);
export const useCart = () => useContext(Ctx);
const key = (i) => i.slug + '|' + i.label;
export default function CartProvider({ children }) {
  const [items, setItems] = useState([]);
  const [ready, setReady] = useState(false);
  useEffect(() => { try { setItems(JSON.parse(localStorage.getItem('pam-cart') || '[]')); } catch {} setReady(true); }, []);
  useEffect(() => { if (ready) localStorage.setItem('pam-cart', JSON.stringify(items)); }, [items, ready]);
  const add = (it, qty = 1) => setItems((c) => c.some((x) => key(x) === key(it)) ? c.map((x) => key(x) === key(it) ? { ...x, qty: x.qty + qty } : x) : [...c, { ...it, qty }]);
  const setQty = (it, qty) => setItems((c) => qty < 1 ? c.filter((x) => key(x) !== key(it)) : c.map((x) => key(x) === key(it) ? { ...x, qty } : x));
  const clear = () => setItems([]);
  const count = items.reduce((a, i) => a + i.qty, 0);
  const subtotal = items.reduce((a, i) => a + i.qty * i.price, 0);
  return <Ctx.Provider value={{ items, add, setQty, clear, count, subtotal }}>{children}</Ctx.Provider>;
}
