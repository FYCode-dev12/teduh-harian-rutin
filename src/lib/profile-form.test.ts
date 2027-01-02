import { describe, expect, it } from "vitest";
import { normalizeTimezone, parseProfileForm } from "./profile-form";

function form(values: Record<string, string>) {
  const data = new FormData();
  for (const [key, value] of Object.entries({ nickname: "Ani", timezone: "Asia/Jakarta", reminderTime: "06:00", ...values }))
    data.set(key, value);
  return data;
}

describe("parseProfileForm", () => {
  it("merapikan dan menerima isian benar", () => {
    expect(parseProfileForm(form({ nickname: "  Ani " }))).toEqual({
      values: { nickname: "Ani", timezone: "Asia/Jakarta", reminderTime: "06:00" },
    });
    expect(parseProfileForm(form({ nickname: "😀".repeat(40) })).error).toBeUndefined();
  });
  it.each([
    [{ nickname: "   " }, "nama"],
    [{ nickname: "a".repeat(41) }, "40"],
    [{ timezone: "Asia/Bohong" }, "zona"],
    [{ timezone: "+07:00" }, "zona"],
    [{ timezone: "" }, "zona"],
    [{ reminderTime: "24:00" }, "jam"],
    [{ reminderTime: "6:00" }, "jam"],
    [{ reminderTime: "" }, "jam"],
  ])("menolak %o", (values, message) => {
    expect(parseProfileForm(form(values)).error).toContain(message);
  });
  it("menolak kolom yang hilang", () => {
    expect(parseProfileForm(new FormData()).error).toBeDefined();
  });
  it("menyamakan Pontianak dengan WIB", () => {
    expect(normalizeTimezone("Asia/Pontianak")).toBe("Asia/Jakarta");
    expect(normalizeTimezone("Asia/Tokyo")).toBe("Asia/Tokyo");
  });
});
