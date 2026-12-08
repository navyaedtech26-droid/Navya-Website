/**
 * Lowercases a sentence-case title for use mid-sentence, keeping acronyms
 * and mixed-case words: "Custom software development" -> "custom software
 * development", but "AI solutions", "DevOps", "NGOs and nonprofits" stay.
 */
export function midSentence(title: string) {
  const first = title.split(" ")[0];
  return /[A-Z].*[A-Z]/.test(first) ? title : title.charAt(0).toLowerCase() + title.slice(1);
}

/**
 * Splits "Short title. Longer explanation." (or "Title — explanation") into
 * its two parts. Returns title: null when the point doesn't have that shape.
 */
export function splitPoint(point: string) {
  const m = point.match(/^([^.]{3,90}?)(?:\.\s+|\s+[—–-]\s+)(.+)$/);
  return m ? { title: m[1], body: m[2] } : { title: null, body: point };
}
