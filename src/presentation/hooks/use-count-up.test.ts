import { describe, expect, it } from "vitest";
import { renderHook } from "@testing-library/react";
import { useCountUp } from "./use-count-up";

describe("useCountUp", () => {
  it("starts at 0", () => {
    const { result } = renderHook(() => useCountUp(100, 800, true));
    expect(result.current).toBe(0);
  });
});
