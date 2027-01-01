/** Referensi satu perikop. Hanya referensi, tidak pernah teks Alkitab. */
export type Passage = {
  /** Kode kitab USFM, misalnya "MRK". */
  book: string;
  chapterStart: number;
  verseStart: number;
  chapterEnd: number;
  verseEnd: number;
};

const BOOK_NAMES: Record<string, string> = { MRK: "Markus" };

/** ID terjemahan TB di YouVersion. */
const YOUVERSION_TB = 306;

export function formatReference(p: Passage): string {
  const name = BOOK_NAMES[p.book];
  if (!name) throw new Error(`Kitab belum dikenal: ${p.book}`);
  const start = `${name} ${p.chapterStart}:${p.verseStart}`;
  if (p.chapterStart !== p.chapterEnd) return `${start}-${p.chapterEnd}:${p.verseEnd}`;
  return p.verseStart === p.verseEnd ? start : `${start}-${p.verseEnd}`;
}

/**
 * Tautan YouVersion. Perikop lintas pasal dibuka di ayat awalnya,
 * karena rentang lintas pasal belum terbukti didukung.
 */
export function youVersionUrl(p: Passage): string {
  const start = `${p.book}.${p.chapterStart}.${p.verseStart}`;
  const range =
    p.chapterStart === p.chapterEnd && p.verseEnd > p.verseStart ? `-${p.verseEnd}` : "";
  return `https://www.bible.com/id/bible/${YOUVERSION_TB}/${start}${range}`;
}

export function sabdaUrl(p: Passage): string {
  return `https://alkitab.sabda.org/passage.php?passage=${encodeURIComponent(formatReference(p))}`;
}
