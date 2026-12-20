// Lowercase first so ẞ and ß both expand to SS. Keep dotless ı distinct from i.
export function companySearchKey(value: string): string {
  return value
    .normalize('NFC')
    .toLowerCase()
    .split('ı')
    .map((part) => part.toUpperCase())
    .join('ı')
    .normalize('NFC')
}
