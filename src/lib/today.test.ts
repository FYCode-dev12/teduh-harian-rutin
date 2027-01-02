import { describe, expect, it } from "vitest";
import { entryForDate, formatDate, formatTime, localDate, missedYesterday, previousDate } from "./today";

describe("hari ini", () => {
  it("memakai tanggal di zona waktu pengguna", () => {
    const now = new Date("2027-01-02T16:30:00Z");
    expect(localDate("Asia/Jakarta", now)).toBe("2027-01-02");
    expect(localDate("Asia/Makassar", now)).toBe("2027-01-03");
    expect(localDate("Asia/Jayapura", now)).toBe("2027-01-03");
  });
  it("berganti tepat tengah malam", () => {
    expect(localDate("Asia/Jakarta", new Date("2027-01-02T16:59:59Z"))).toBe("2027-01-02");
    expect(localDate("Asia/Jakarta", new Date("2027-01-02T17:00:00Z"))).toBe("2027-01-03");
  });
  it("menghitung kemarin lintas bulan dan tahun", () => {
    expect(previousDate("2027-01-01")).toBe("2026-12-31");
    expect(previousDate("2028-03-01")).toBe("2028-02-29");
  });
  it("memilih isi rencana dan mengulang setelah habis", () => {
    const plan = ["a", "b", "c"];
    expect(entryForDate(plan, "2027-01-30", "2027-01-30")).toBe("a");
    expect(entryForDate(plan, "2027-01-30", "2027-02-01")).toBe("c");
    expect(entryForDate(plan, "2027-01-30", "2027-02-02")).toBe("a");
    expect(entryForDate(plan, "2027-01-30", "2027-01-29")).toBe("a");
    expect(() => entryForDate([], "2027-01-30", "2027-01-30")).toThrow("kosong");
  });
  it("mengenali kemarin yang kelewat, kecuali di hari pertama", () => {
    expect(missedYesterday("2027-01-03", "2027-01-03", [])).toBe(false);
    expect(missedYesterday("2027-01-02", "2027-01-03", [])).toBe(true);
    expect(missedYesterday("2027-01-02", "2027-01-03", ["2027-01-02"])).toBe(false);
  });
  it("menulis tanggal dan jam dalam bahasa Indonesia", () => {
    expect(formatDate("2027-01-03")).toBe("Minggu, 3 Januari");
    expect(formatTime("2027-01-02T23:12:00Z", "Asia/Jakarta")).toBe("06.12");
  });
});
