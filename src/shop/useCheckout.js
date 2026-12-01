import { useRef, useState } from "react";
import { orderTotal } from "./orderTotal.js";
import { validateOrder } from "./validateOrder.js";

export const STEPS = ["datos", "pago", "resumen"];
export const EMPTY_FORM = { name: "", email: "", phone: "", address: "", method: "card" };

export function useCheckout({ lines, catalog, createOrder }) {
  const [step, setStep] = useState("datos");
  const [form, setForm] = useState({ ...EMPTY_FORM });
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const [order, setOrder] = useState(null);
  const [error, setError] = useState(null);
  const inFlight = useRef(false);

  const setField = (name, value) => setForm((current) => ({ ...current, [name]: value }));

  const next = () => {
    if (step !== "datos" && step !== "pago") return false;
    const allowed = step === "datos" ? ["name", "email", "phone", "address"] : ["payment"];
    const found = validateOrder(
      { customer: form, lines, payment: { method: form.method } },
      catalog
    ).filter((item) => allowed.includes(item.field));
    if (found.length > 0) {
      setErrors(Object.fromEntries(found.map((item) => [item.field, item.code])));
      return false;
    }
    setErrors({});
    setStep(step === "datos" ? "pago" : "resumen");
    return true;
  };

  const back = () => {
    setStep((current) => (current === "pago" || current === "resumen" ? STEPS[STEPS.indexOf(current) - 1] : current));
    setErrors({});
  };

  const submit = async () => {
    if (step !== "resumen" || inFlight.current) return null;
    inFlight.current = true;
    setSubmitting(true);
    setError(null);

    const payload = {
      customer: { name: form.name, email: form.email, phone: form.phone, address: form.address },
      lines: lines.map((line) => ({ productId: line.productId, qty: line.qty, price: line.price })),
      payment: { method: form.method },
      total: orderTotal(lines, catalog).total,
    };

    try {
      const created = await createOrder(payload);
      setOrder(created);
      setStep("confirmado");
      return created;
    } catch (failure) {
      setError(failure);
      return null;
    } finally {
      setSubmitting(false);
      inFlight.current = false;
    }
  };

  const reset = () => {
    inFlight.current = false;
    setStep("datos");
    setForm({ ...EMPTY_FORM });
    setErrors({});
    setSubmitting(false);
    setOrder(null);
    setError(null);
  };

  return { step, form, errors, submitting, order, error, setField, next, back, submit, reset };
}
