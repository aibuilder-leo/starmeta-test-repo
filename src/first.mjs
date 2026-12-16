export function firstName(value) {
  const trimmed = String(value ?? '').trim();
  if (!trimmed) return '';
  return trimmed.split(/\s+/)[0];
}
