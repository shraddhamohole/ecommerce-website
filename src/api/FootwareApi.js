// src/api/footwearApi.js
const footwearProducts = Array.from({ length: 10 }, (_, i) => ({
  id: i + 1,
  title: `Footwear Product ${i + 1}`,
  price: 49.99 + i,
  image: `/assets/f${i + 1}.jpg`,
}));

export default footwearProducts;
