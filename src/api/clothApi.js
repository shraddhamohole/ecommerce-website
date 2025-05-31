// src/api/clothApi.js
const products = Array.from({ length: 10 }, (_, i) => ({
  id: i + 1,
  title: `Cloth Product ${i + 1}`,
  price: 29.99 + i,
  image: `/assets/photo${i + 1}.jpg`,
}));

export default products;
