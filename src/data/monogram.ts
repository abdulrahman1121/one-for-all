// Two-letter badge for a site name: "SuperDriver" -> "SD", "Game Genie" -> "GG", "Vitals" -> "VI".
export function getMonogram(name: string): string {
  // Split on spaces, then split camelCase words ("SuperDriver" -> "Super", "Driver").
  const words = name
    .trim()
    .split(/\s+/)
    .flatMap((word) => word.split(/(?<=[a-z])(?=[A-Z])/))
    .filter(Boolean)
  if (words.length === 0) return '?'
  // Array.from splits by character, so accented letters and emoji are not cut in half.
  const letters =
    words.length >= 2
      ? [Array.from(words[0])[0], Array.from(words[1])[0]]
      : Array.from(words[0]).slice(0, 2)
  return letters.join('').toUpperCase()
}
