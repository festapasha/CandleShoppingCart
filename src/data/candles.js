// 24 premade candles for the Shop page
const names = [
  'Fresh Orange', 'Pumpkin Parade', 'Vanilla Bean', 'Cedar & Sage',
  'Lavender Fields', 'Cinnamon Spice', 'Sea Salt Breeze', 'Blooming Peony',
  'Autumn Harvest', 'Citrus Grove', 'Midnight Jasmine', 'Toasted Marshmallow',
  'Pine Forest', 'Honey Amber', 'Coconut Lime', 'Spiced Chai',
  'Rose Garden', 'Fig & Clove', 'Mint Eucalyptus', 'Maple Sugar',
  'Wild Berry', 'Sandalwood Musk', 'Green Tea', 'Winter Cabin',
];

const colors = [
  '#e07a3e', '#d9702b', '#f2e2c4', '#8A9A7B', '#b8a1c9', '#c1502e',
  '#a8c4d1', '#e8b8c9', '#c97d3e', '#f0a83c', '#4b3f6b', '#e6c9a0',
  '#3f5f45', '#e0a94a', '#e8e07a', '#c98a4a', '#d16b8f', '#7a3f3f',
  '#7aa88a', '#c98a4a', '#7a3f5a', '#8f7a5a', '#a3b899', '#4a6070',
];

const tags = [
  'Best Seller', null, null, 'New', null, 'Sale', null, null,
  'New', null, null, 'Sale', null, null, 'Best Seller', null,
  null, 'New', null, null, 'Sale', null, null, null,
];

const descriptions = [
  'Bright citrus notes with a hint of fresh zest.',
  'Warm cinnamon and coriander over sweet pumpkin.',
  'Classic sweet vanilla, smooth and comforting.',
  'Earthy cedarwood balanced with fresh sage.',
  'Calming lavender straight from the field.',
  'Rich cinnamon and clove for cozy nights.',
  'Crisp ocean air with a salty mineral base.',
  'Delicate peony petals in full bloom.',
  'A blend of autumn spice and harvest fruit.',
  'Zesty citrus grove picked at sunrise.',
  'Deep jasmine with a touch of midnight musk.',
  'Sweet toasted marshmallow over a campfire.',
  'Fresh cut pine straight from the forest.',
  'Golden honey wrapped in warm amber.',
  'Tropical coconut with a splash of lime.',
  'Spiced chai tea, warm and aromatic.',
  'A full bouquet of blooming roses.',
  'Ripe fig paired with earthy clove.',
  'Cooling mint with fresh eucalyptus.',
  'Buttery maple sugar, sweet and rich.',
  'Juicy wild berries picked at peak season.',
  'Smooth sandalwood with a hint of musk.',
  'Delicate green tea, calm and grounding.',
  'A cozy cabin scent of woodsmoke and snow.',
];

const candles = names.map((name, i) => ({
  id: `candle-${i + 1}`,
  name,
  description: descriptions[i],
  price: Number((14.99 + (i % 6) * 3.5).toFixed(2)),
  color: colors[i],
  tag: tags[i],
}));

export default candles;