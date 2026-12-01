import { describe, expect, it } from "vitest";
import { formatBytes, MAX_PHOTOS, MAX_PHOTO_BYTES, MAX_TOTAL_BYTES, validatePhoto } from "./consultationPhotos";
describe("consultation photo limits", () => {
  it("accepts supported images and rejects unsupported and oversized files", () => {
    expect(validatePhoto({ name: "smile.jpg", type: "image/jpeg", size: 4_000_000 })).toBeNull();
    expect(validatePhoto({ name: "smile.heic", type: "image/heic", size: 4_000_000 })).toContain("Convert HEIC");
    expect(validatePhoto({ name: "large.jpg", type: "image/jpeg", size: 25_000_001 })).toContain("25 MB");
  });
  it("uses decimal upload budgets and accurately formats an empty selection", () => {
    expect(MAX_TOTAL_BYTES).toBe(8_000_000);
    expect(MAX_PHOTOS).toBe(10);
    expect(MAX_PHOTOS * MAX_PHOTO_BYTES).toBeLessThanOrEqual(MAX_TOTAL_BYTES);
    expect(formatBytes(0)).toBe("0 KB");
    expect(formatBytes(600_000)).toBe("600 KB");
    expect(formatBytes(1_500_000)).toBe("1.5 MB");
  });
});
