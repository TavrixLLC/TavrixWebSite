import { describe, expect, it } from "vitest";
import { isLocale, localizePath, localeDirection } from "@/lib/i18n";

describe("locale utilities", () => {
  it("recognizes supported locales", () => {
    expect(isLocale("en")).toBe(true);
    expect(isLocale("ar")).toBe(true);
    expect(isLocale("ku")).toBe(false);
  });

  it("preserves the current path while switching languages", () => {
    expect(localizePath("/en/projects/enterprise-mapping-platform", "ar")).toBe("/ar/projects/enterprise-mapping-platform");
  });

  it("returns correct text direction", () => {
    expect(localeDirection("en")).toBe("ltr");
    expect(localeDirection("ar")).toBe("rtl");
  });
});
