import { act, cleanup, fireEvent, render, screen } from "@testing-library/react";
import { renderToString } from "react-dom/server";
import { afterEach, describe, expect, it, vi } from "vitest";
import { CurtainIntro } from "@/components/birthday/CurtainIntro";

vi.mock("@/components/birthday/sounds", () => ({
  playWhoosh: vi.fn(),
  playPop: vi.fn(),
  playBirthdayMelody: vi.fn(),
}));

afterEach(() => {
  cleanup();
  vi.useRealTimers();
});

describe("Curtain opening", () => {
  it("does not accept clicks until the opening screen is interactive", () => {
    const container = document.createElement("div");
    container.innerHTML = renderToString(<CurtainIntro onEnter={() => {}} />);
    expect(container.querySelector("button")?.disabled).toBe(true);

    render(<CurtainIntro onEnter={() => {}} />);
    expect(screen.getByRole("button", { name: "Open" }).hasAttribute("disabled")).toBe(false);
  });

  it("starts counting after a single Open click", async () => {
    vi.useFakeTimers();
    render(<CurtainIntro onEnter={() => {}} />);
    fireEvent.click(screen.getByRole("button", { name: "Open" }));
    await act(async () => { await vi.advanceTimersByTimeAsync(2200); });
    expect(screen.getByText("0")).toBeDefined();
    await act(async () => { await vi.advanceTimersByTimeAsync(500); });
    expect(screen.getByText("1")).toBeDefined();
  });
});