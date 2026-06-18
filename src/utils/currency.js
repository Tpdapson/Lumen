export function currencyFor(event) {
  return event?.city === 'Lagos' ? '₦' : '$';
}

export function formatPrice(amount, event) {
  return `${currencyFor(event)}${Number(amount).toLocaleString()}`;
}
