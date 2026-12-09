export function toPaise(value) {
  const amount = Number(value);
  if (!Number.isFinite(amount) || amount < 0) throw new Error('Amount must be a valid non-negative number');
  return Math.round(amount * 100);
}
export function calculateTotals(items, discountPaise = 0) {
  const subtotalPaise = items.reduce((sum, item) => sum + item.unitPricePaise * item.quantity, 0);
  const taxPaise = items.reduce((sum, item) => sum + Math.round(item.unitPricePaise * item.quantity * item.taxRate / 100), 0);
  const safeDiscount = Math.min(Math.max(0, discountPaise), subtotalPaise + taxPaise);
  return { subtotalPaise, taxPaise, discountPaise: safeDiscount, totalPaise: Math.max(0, subtotalPaise + taxPaise - safeDiscount) };
}