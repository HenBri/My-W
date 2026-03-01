// Map each letter (A-Z) to a flower type with specific colors and characteristics
export const FLOWER_TYPES = {
  A: { name: 'Rose', color: '#ef4444', hue: 0 },
  B: { name: 'Tulip', color: '#f97316', hue: 15 },
  C: { name: 'Daisy', color: '#eab308', hue: 45 },
  D: { name: 'Sunflower', color: '#fbbf24', hue: 40 },
  E: { name: 'Iris', color: '#a855f7', hue: 270 },
  F: { name: 'Lavender', color: '#d8b4fe', hue: 270 },
  G: { name: 'Lily', color: '#ec4899', hue: 330 },
  H: { name: 'Orchid', color: '#d946ef', hue: 280 },
  I: { name: 'Jasmine', color: '#f1f5f9', hue: 210 },
  J: { name: 'Honeysuckle', color: '#fca5a5', hue: 0 },
  K: { name: 'Kale', color: '#22c55e', hue: 120 },
  L: { name: 'Lotus', color: '#60a5fa', hue: 210 },
  M: { name: 'Magnolia', color: '#c084fc', hue: 270 },
  N: { name: 'Narcissus', color: '#fbbf24', hue: 45 },
  O: { name: 'Oleander', color: '#f43f5e', hue: 350 },
  P: { name: 'Peony', color: '#ec4899', hue: 330 },
  Q: { name: 'Quince', color: '#f97316', hue: 20 },
  R: { name: 'Rhododendron', color: '#8b5cf6', hue: 260 },
  S: { name: 'Snapdragon', color: '#06b6d4', hue: 180 },
  T: { name: 'Tulip', color: '#ef4444', hue: 0 },
  U: { name: 'Ursinia', color: '#fbbf24', hue: 40 },
  V: { name: 'Verbena', color: '#a78bfa', hue: 250 },
  W: { name: 'Wisteria', color: '#a78bfa', hue: 250 },
  X: { name: 'Xanthium', color: '#84cc16', hue: 90 },
  Y: { name: 'Yarrow', color: '#fcd34d', hue: 50 },
  Z: { name: 'Zinnia', color: '#f97316', hue: 25 },
};

export type FlowerType = keyof typeof FLOWER_TYPES;

export function getFlowerColor(letter: string): string {
  const flower = FLOWER_TYPES[letter.toUpperCase() as FlowerType];
  return flower ? flower.color : '#64748b';
}

export function getFlowerName(letter: string): string {
  const flower = FLOWER_TYPES[letter.toUpperCase() as FlowerType];
  return flower ? flower.name : 'Unknown';
}

export const FLOWER_LIMIT = 14;
export const SCALE_INCREMENT = 0.1; // 10% increase
export const GARDEN_BOUNDS = 20; // Garden is 40x40 (-20 to 20 on x and z)
