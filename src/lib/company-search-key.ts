// Default (non-Turkic) full case folding. Process one code point at a time
// so lowercasing never introduces context-dependent forms like final sigma.
// These are the exceptions to upper-then-lower in Unicode 17 CaseFolding.txt.
function foldCharacter(char: string): string {
  if (char === 'ı') return char
  if (char === 'ẞ') return 'ss'
  if (/\p{Script=Cherokee}/u.test(char)) return char.toUpperCase()
  return char.toUpperCase().toLowerCase()
}

export function companySearchKey(value: string): string {
  return Array.from(value.normalize('NFC'), foldCharacter).join('').normalize('NFC')
}
