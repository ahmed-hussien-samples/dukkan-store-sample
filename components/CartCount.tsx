'use client';

import { useEffect, useState } from 'react';
import { CART_EVENT, cartCount } from '@/lib/cart';

export function CartCount() {
  const [count, setCount] = useState(0);

  useEffect(() => {
    const sync = () => setCount(cartCount());
    sync();
    window.addEventListener(CART_EVENT, sync);
    window.addEventListener('storage', sync);
    return () => {
      window.removeEventListener(CART_EVENT, sync);
      window.removeEventListener('storage', sync);
    };
  }, []);

  return <span className="count">{count}</span>;
}
