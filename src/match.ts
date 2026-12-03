/* The keyword matching the product does, ported from stilltyping-backend app/matcher.py so the
   homepage demo answers exactly what the real automation would.

   normalize(): NFKC, lower case, keep letters (L), combining marks (M) and numbers (N),
   collapse everything else to single spaces. Keeping the marks is what lets Tamil,
   Hindi, Malayalam, Kannada and Telugu keywords match: their vowel signs are marks. */

export function normalize(text: string): string {
  return text
    .normalize('NFKC')
    .toLowerCase()
    .replace(/[^\p{L}\p{M}\p{N}]+/gu, ' ')
    .trim()
}

export type MatchType = 'contains' | 'exact' | 'any'

export function matches(type: MatchType, keywords: string[], text: string): boolean {
  if (type === 'any') return true
  const said = normalize(text)
  if (!said) return false
  const words = keywords.map(normalize).filter(Boolean)
  if (type === 'exact') return words.includes(said)
  // "contains" is whole words only: "link" matches "LINK pls!" but not "linkedin".
  const padded = ` ${said} `
  return words.some(word => padded.includes(` ${word} `))
}
