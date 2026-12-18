import { describe, it, expect, vi } from "vitest";
import { sanitizeInput, logAnalytics } from "./app.js";

describe("Dog Walking Service Static Landing Page", () => {
  it("sanitizes XSS payloads from text inputs", () => {
    const dirty = "<script>alert('xss')</script>";
    const clean = sanitizeInput(dirty);
    expect(clean).toBe("&lt;script&gt;alert(&#x27;xss&#x27;)&lt;/script&gt;");
    expect(clean).not.toContain("<script>");
  });

  it("handles empty or non-string inputs safely", () => {
    expect(sanitizeInput("")).toBe("");
    expect(sanitizeInput(null)).toBe("");
  });

  it("logs simulated analytics telemetry message", () => {
    const spy = vi.spyOn(console, "log").mockImplementation(() => {});
    logAnalytics("Test Action");
    expect(spy).toHaveBeenCalledWith(
      "[Analytics] User interacted with Static Landing Page: Test Action"
    );
    spy.mockRestore();
  });
});