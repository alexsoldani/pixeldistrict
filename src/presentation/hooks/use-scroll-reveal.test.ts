import { describe, expect, it } from "vitest";
import { renderHook } from "@testing-library/react";
import { useScrollReveal } from "./use-scroll-reveal";

describe("useScrollReveal", () => {
  it("returns isRevealed false and a ref initially", () => {
    const { result } = renderHook(() => useScrollReveal());
    expect(result.current.isRevealed).toBe(false);
    expect(result.current.ref).toBeDefined();
    expect(result.current.ref.current).toBeNull();
  });
});
