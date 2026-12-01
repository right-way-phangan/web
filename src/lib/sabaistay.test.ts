import { describe, it, expect } from "vitest";
import { sabaiDistrictUrl } from "./sabaistay";

describe("sabaiDistrictUrl", () => {
  it("ведёт на страницу района SabaiStay с UTM-источником RW", () => {
    const u = new URL(sabaiDistrictUrl("ban-tai"));
    expect(u.origin + u.pathname).toBe("https://sabaistay.com/district/ban-tai");
    expect(u.searchParams.get("utm_source")).toBe("rightwaygroup.co");
    expect(u.searchParams.get("utm_content")).toBe("ban-tai");
  });

  it("переводит расходящиеся slug'и и падает на главную, где района нет", () => {
    expect(new URL(sabaiDistrictUrl("madeau-wan")).pathname).toBe("/district/madeua-wan");
    expect(new URL(sabaiDistrictUrl("thong-nai-pan")).pathname).toBe("/district/thong-nai-pan-noi");
    expect(new URL(sabaiDistrictUrl("haad-yuan-tien")).pathname).toBe("/");
  });
});
