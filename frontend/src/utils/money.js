export function formatPaise(paise) {
  if (paise === null || paise === undefined) return "₹0.00";
  const rupees = Number(paise) / 100;
  return `₹${rupees.toLocaleString("en-IN", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })}`;
}
