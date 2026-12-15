export function formatName(value) {
  return String(value ?? '').trim() || 'Guest';
}
