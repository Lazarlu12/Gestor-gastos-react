// models/gasto.js
export const createTransaction = (formData) => ({
  id: crypto.randomUUID(),
  description: formData.descripcion,
  amount: Number(formData.monto),
  category: formData.categoria,
  date: formData.fecha,
  type: formData.tipo
});
