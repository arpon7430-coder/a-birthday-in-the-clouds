import { act, cleanup, fireEvent, render, screen } from "@testing-library/react";
import { renderToString } from "react-dom/server";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { CurtainIntro } from "@/components/birthday/CurtainIntro";

vi.mock("@/components/birthday/sounds", () => ({
  playWhoosh: vi.fn(),
  playPop: vi.fn(),
  playBirthdayMelody: vi.fn(),
  playCountdownChime: vi.fn(),
}));

afterEach(() => {
  cleanup();
  vi.useRealTimers();
  vi.unstubAllGlobals();
});

beforeEach(() => {
  vi.stubGlobal("Image", class { complete = true; onload = null; onerror = null; src = ""; });
});

describe("Curtain opening", () => {
  it("waits for all first-screen images before accepting Open", () => {
    const pending: { onload: (() => void) | null; onerror: (() => void) | null }[] = [];
    vi.stubGlobal("Image", class {
      complete = false;
      src = "";
      onload: (() => void) | null = null;
      onerror: (() => void) | null = null;
      constructor() { pending.push(this); }
    });
    render(<CurtainIntro onEnter={() => {}} />);
    expect(screen.getByRole("button", { name: "Open" })).toBeDisabled();
    act(() => { pending[0]?.onload?.(); pending[1]?.onload?.(); });
    expect(screen.getByRole("button", { name: "Open" })).toBeDisabled();
    act(() => { pending[2]?.onload?.(); });
    expect(screen.getByRole("button", { name: "Open" })).toBeEnabled();
  });

  it("does not accept clicks until the opening screen is interactive", () => {
    const container = document.createElement("div");
    container.innerHTML = renderToString(<CurtainIntro onEnter={() => {}} />);
    expect(container.querySelector("button")?.disabled).toBe(true);

    render(<CurtainIntro onEnter={() => {}} />);
    expect(screen.getByRole("button", { name: "Open" }).hasAttribute("disabled")).toBe(false);
  });

  it("picks up the remote, turns on the TV, then opens the curtains after one click", async () => {
    vi.useFakeTimers();
    render(<CurtainIntro onEnter={() => {}} />);
    fireEvent.click(screen.getByRole("button", { name: "Open" }));
    expect(document.querySelector('[data-opening-stage="remote"]')).not.toBeNull();
    await act(async () => { await vi.advanceTimersByTimeAsync(900); });
    expect(document.querySelector('[data-opening-stage="tv"]')).not.toBeNull();
    expect(screen.queryByText("0")).toBeNull();
    await act(async () => { await vi.advanceTimersByTimeAsync(1100); });
    await act(async () => { await vi.advanceTimersByTimeAsync(2200); });
    expect(screen.getByText("0")).toBeDefined();
    await act(async () => { await vi.advanceTimersByTimeAsync(500); });
    expect(screen.getByText("1")).toBeDefined();
  });

  it("stops at age 19 and extinguishes the candle before entering", async () => {
    vi.useFakeTimers();
    render(<CurtainIntro onEnter={() => {}} />);
    fireEvent.click(screen.getByRole("button", { name: "Open" }));
    for (const delay of [900, 1100, 2200, 500, ...Array.from({ length: 18 }, () => 480)]) {
      await act(async () => { await vi.advanceTimersByTimeAsync(delay); });
    }
    expect(screen.getByText("19")).toBeDefined();
    await act(async () => { await vi.advanceTimersByTimeAsync(900); });
    expect(document.querySelector('[data-candle-lit="false"]')).not.toBeNull();
    await act(async () => { await vi.advanceTimersByTimeAsync(2000); });
    expect(screen.queryByText("20")).toBeNull();
    expect(screen.getByRole("button", { name: "Enter" })).toBeDefined();
  });
});