import { render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import {
  districtMetrics,
  memberClassifications,
} from "@/infrastructure/static-mission-dashboard";
import { MissionDashboard } from "./mission-dashboard";

vi.mock("@/presentation/hooks/use-scroll-reveal", () => ({
  useScrollReveal: () => ({ ref: { current: null }, isRevealed: true }),
}));
vi.mock("@/presentation/hooks/use-count-up", () => ({
  useCountUp: (end: number) => end,
}));

describe("MissionDashboard", () => {
  it("renders the district identity and canonical church names", () => {
    render(<MissionDashboard />);

    expect(
      screen.getByRole("heading", { name: "Distrito de Itatiaia" }),
    ).toBeInTheDocument();
    expect(
      screen.getAllByText((_, element) =>
        element?.textContent?.includes("Duque de Caxias - ARJ") ?? false,
      ).length,
    ).toBeGreaterThan(0);
    expect(screen.getByText("Pr. Alexandre Soldani")).toBeInTheDocument();

    for (const churchName of [
      "Itatiaia",
      "Sarapuí",
      "Copacabana DC",
      "Dr. Laureano",
    ]) {
      expect(screen.getAllByText(churchName).length).toBeGreaterThan(0);
    }
  });

  it("renders the critical district metrics and missionary goals label", () => {
    render(<MissionDashboard />);

    expect(screen.getByText("496")).toBeInTheDocument();
    expect(screen.getByText("239")).toBeInTheDocument();
    expect(screen.getByText("188 · 37,9%")).toBeInTheDocument();
    expect(screen.getByText("15")).toBeInTheDocument();
    expect(
      screen.getByRole("heading", { name: "Metas Missionárias" }),
    ).toBeInTheDocument();
    expect(screen.getByText("Metas ARJ")).toBeInTheDocument();
  });

  it("keeps consolidated percentages aligned with the source data", () => {
    const activeMetric = districtMetrics.find((metric) => metric.id === "active");
    const rescueClassification = memberClassifications.find(
      (classification) => classification.id === "a-resgatar",
    );

    expect(activeMetric?.detail).toBe("48,2% do total");
    expect(rescueClassification).toMatchObject({
      value: 188,
      percentage: "37,9%",
    });
  });
});
