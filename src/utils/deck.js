// src/utils/deck.js
export function createDeck(values = null) {
  // default emoji set
  const baseValues =
    values ??
    ["🐱", "🐶", "🦊", "🐻", "🐼", "🐸", "🦁", "🐵"].slice(0, 6); // pick 6 by default

  // create pairs with unique ids
  const pairs = baseValues.flatMap((value, i) => [
    { id: `${i}-a`, value, flipped: false, matched: false },
    { id: `${i}-b`, value, flipped: false, matched: false },
  ]);

  // simple Fisher-Yates shuffle
  for (let i = pairs.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [pairs[i], pairs[j]] = [pairs[j], pairs[i]];
  }

  return pairs;
}
