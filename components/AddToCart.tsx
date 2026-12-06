'use client';

import { useState } from 'react';
import { addToCart } from '@/lib/cart';

export function AddToCart({
  slug,
  label,
  addedLabel,
  qty = 1,
  variant = 'card',
}: {
  slug: string;
  label: string;
  addedLabel: string;
  qty?: number;
  variant?: 'card' | 'solid';
}) {
  const [added, setAdded] = useState(false);

  function handleClick() {
    addToCart(slug, qty);
    setAdded(true);
    window.setTimeout(() => setAdded(false), 1400);
  }

  return (
    <button type="button" className={variant === 'card' ? 'add' : 'btn'} onClick={handleClick}>
      {added ? addedLabel : label}
    </button>
  );
}
