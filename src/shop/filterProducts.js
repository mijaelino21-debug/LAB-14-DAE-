export function filterProducts(products, { query = "", category = "all", maxPrice = null } = {}) {
  const text = String(query).trim().toLowerCase();
  return products.filter((product) => {
    if (text && !String(product.name).toLowerCase().includes(text)) return false;
    if (category && category !== "all" && product.category !== category) return false;
    if (maxPrice !== null && product.price > maxPrice) return false;
    return true;
  });
}
