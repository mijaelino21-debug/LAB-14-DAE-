export const PAYMENT_METHODS = ["card", "yape"];

export function validateOrder(order, catalog) {
  const errors = [];
  const customer = order?.customer ?? {};
  const lines = Array.isArray(order?.lines) ? order.lines : [];

  const name = customer.name;
  if (typeof name !== "string" || name.trim().length < 3) errors.push({ field: "name", code: "nombre" });

  const email = customer.email;
  if (typeof email !== "string" || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    errors.push({ field: "email", code: "email" });
  }

  const phone = customer.phone;
  if (typeof phone !== "string" || !/^9\d{8}$/.test(phone)) {
    errors.push({ field: "phone", code: "telefono" });
  }

  const address = customer.address;
  if (typeof address !== "string" || address.trim().length < 5) {
    errors.push({ field: "address", code: "direccion" });
  }

  if (lines.length === 0) {
    errors.push({ field: "lines", code: "vacio" });
  } else {
    lines.forEach((line, index) => {
      const field = `lines[${index}]`;
      const product = catalog.find((item) => item.id === line?.productId);
      if (!product) {
        errors.push({ field, code: "producto" });
        return;
      }
      const qty = line?.qty;
      if (!Number.isInteger(qty) || qty < 1) {
        errors.push({ field, code: "cantidad" });
        return;
      }
      if (qty > product.stock) errors.push({ field, code: "stock" });
    });
  }

  const method = order?.payment?.method;
  if (!PAYMENT_METHODS.includes(method)) errors.push({ field: "payment", code: "pago" });

  return errors;
}
