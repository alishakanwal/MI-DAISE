export const categories = ["Co-ord Sets", "Dresses", "Kurta Sets", "Festive", "Summer"];

const item = (id, name, file, category, price, type) => ({
  id,
  name,
  image: `/image/${file}`,
  category,
  price,
  type,
});

export const products = [
  item(1, "Black Embroidered Set", "black-embroidered-set.jpeg", "Co-ord Sets", 4200, "best"),
  item(2, "Botanical Midi Dress", "botanical-midi-dress.jpeg", "Dresses", 3200, "best"),
  item(3, "Dusty Rose Floral Set", "dusty-rose-floral-set.jpeg", "Co-ord Sets", 3800, "best"),
  item(4, "Noir Peony Gharara", "noir-peony-gharara.png", "Festive", 4500, "best"),
  item(5, "Ochre Heritage Set", "ochre-heritage-set.png", "Kurta Sets", 3900, "best"),
  item(6, "Sunlit Chevron Set", "sunlit-chevron-set.png", "Festive", 4100, "best"),
  item(7, "Crimson Motif Tunic", "crimson-motif-tunic.jpeg", "Dresses", 2800, "new"),
  item(8, "Espresso Paisley Set", "espresso-paisley-set.jpeg", "Co-ord Sets", 3700, "new"),
  item(9, "Floral Blue Cord Set", "floral blue cord set.jpeg", "Co-ord Sets", 3600, "new"),
  item(10, "Maroon Blazer Paisley Set", "maroon-blazer-paisley-set.jpeg", "Co-ord Sets", 4300, "new"),
  item(11, "Midnight Kurta Set", "midnight-kurta-set.png", "Kurta Sets", 3500, "new"),
  item(12, "Plum Wrap Set", "plum-wrap-set.png", "Festive", 3900, "new"),
  item(13, "Rosewood Halter Set", "rosewood-halter-set.png", "Summer", 3300, "new"),
  item(14, "Sky Stripe Floral Set", "sky-stripe-floral-set.png", "Summer", 3100, "new"),
];
export const saleIds = [2, 4, 6, 8, 10, 12];
export const DISCOUNT = 20;
// product number: [rating, kitne logon ne di]
export const ratings = {
  1: [4.8, 24],
  2: [4.5, 18],
  3: [4.7, 31],
  4: [4.9, 27],
  5: [4.6, 15],
  6: [4.4, 12],
  7: [4.3, 9],
  8: [4.7, 20],
  9: [4.5, 11],
  10: [4.8, 16],
  11: [4.6, 14],
  12: [4.4, 10],
  13: [4.2, 8],
  14: [4.5, 13],
};