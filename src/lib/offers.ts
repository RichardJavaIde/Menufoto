//src/lib/offers.ts
// Regla de "oferta activa" para el menú público (se evalúa en el servidor en cada visita).
// Es la misma que usa la TV (activeOfferCents en tv-frames.ts): hay precio de oferta y la
// fecha actual cae dentro del rango; inicio y fin son opcionales.
export function activeOfferPrice(
  dish: { offerPriceCents: number | null; offerStart: Date | null; offerEnd: Date | null },
  now: Date = new Date()
): number | null {
  if (dish.offerPriceCents === null) return null;
  if (dish.offerStart && now < dish.offerStart) return null;
  if (dish.offerEnd && now > dish.offerEnd) return null;
  return dish.offerPriceCents;
}

// Descuento redondeado (17 → "−17 %"). 0 si la oferta no es más barata.
export function offerDiscountPercent(priceCents: number, offerCents: number): number {
  if (priceCents <= 0 || offerCents >= priceCents) return 0;
  return Math.round((1 - offerCents / priceCents) * 100);
}
