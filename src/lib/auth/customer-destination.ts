export function customerDestination(next: string): string {
  if (next !== '/order' && !next.startsWith('/order?')) return '/dashboard';
  const input = new URLSearchParams(next.startsWith('/order?') ? next.slice(7) : '');
  const safe = new URLSearchParams();
  for (const key of ['service', 'package']) {
    const value = input.get(key);
    if (value) safe.set(key, value);
  }
  return '/order' + (safe.size ? '?' + safe.toString() : '');
}
