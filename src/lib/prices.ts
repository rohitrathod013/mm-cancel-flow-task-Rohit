export function discounted(monthlyCents: number, mode: 'flat-1000'|'percent-50') {
  return mode === 'percent-50'
    ? Math.floor(monthlyCents / 2)
    : Math.max(0, monthlyCents - 1000); // brief’s $10 off
}
