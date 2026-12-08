/**
 * displayCase — shows an original upper-case string in readable title case
 * without changing its words, spelling or numbers ("MOMENTO", "10K+" stay).
 */
const minorWords = new Set(['a', 'an', 'and', 'by', 'for', 'in', 'of', 'on', 'our', 'the', 'to', 'with', 'your', '&'])
const keepAsWritten = new Set(['your', 'our'])

export function displayCase(text) {
  return text
    .split(' ')
    .map((word, index) => {
      if (/\d/.test(word)) return word
      const lower = word.toLowerCase()
      if (index > 0 && minorWords.has(lower) && !keepAsWritten.has(lower)) return lower
      return lower.charAt(0).toUpperCase() + lower.slice(1)
    })
    .join(' ')
}

/** sentenceCase — "WE ONLY HAVE 11 SLOTS" → "We only have 11 slots". */
export function sentenceCase(text) {
  const lower = text
    .split(' ')
    .map((word) => (/\d/.test(word) ? word : word.toLowerCase()))
    .join(' ')
  return lower.charAt(0).toUpperCase() + lower.slice(1)
}
