import { describe, expect, it } from "vitest";
import { formatReference, sabdaUrl, youVersionUrl, type Passage } from "./passage";

const satuPasal: Passage = { book: "MRK", chapterStart: 1, verseStart: 29, chapterEnd: 1, verseEnd: 39 };
const lintasPasal: Passage = { book: "MRK", chapterStart: 8, verseStart: 31, chapterEnd: 9, verseEnd: 1 };
const satuAyat: Passage = { book: "MRK", chapterStart: 1, verseStart: 1, chapterEnd: 1, verseEnd: 1 };

describe("perikop", () => {
  it("menulis referensi", () => {
    expect(formatReference(satuPasal)).toBe("Markus 1:29-39");
    expect(formatReference(lintasPasal)).toBe("Markus 8:31-9:1");
    expect(formatReference(satuAyat)).toBe("Markus 1:1");
  });
  it("menolak kitab yang belum dikenal", () => {
    expect(() => formatReference({ ...satuAyat, book: "XXX" })).toThrow("XXX");
  });
  it("membuat tautan YouVersion", () => {
    expect(youVersionUrl(satuPasal)).toBe("https://www.bible.com/id/bible/306/MRK.1.29-39");
    expect(youVersionUrl(lintasPasal)).toBe("https://www.bible.com/id/bible/306/MRK.8.31");
    expect(youVersionUrl(satuAyat)).toBe("https://www.bible.com/id/bible/306/MRK.1.1");
  });
  it("membuat tautan SABDA", () => {
    expect(sabdaUrl(satuPasal)).toBe("https://alkitab.sabda.org/passage.php?passage=Markus%201%3A29-39");
  });
});
