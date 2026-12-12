import { act, cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { MemoryBook } from "@/components/birthday/MemoryBook";
import { BalloonFinale } from "@/components/birthday/BalloonFinale";

const scroll = vi.hoisted(() => ({ change: undefined as ((value: number) => void) | undefined }));
vi.mock("@/components/birthday/sounds", () => ({ playPageFlip: vi.fn(), playPop: vi.fn() }));
vi.mock("framer-motion", async (importOriginal) => {
  const original = await importOriginal<typeof import("framer-motion")>();
  return { ...original, useScroll: () => ({ scrollYProgress: {} }), useMotionValueEvent: (_value: unknown, _event: string, change: (value: number) => void) => { scroll.change = change; } };
});
beforeEach(() => {
  vi.stubGlobal("IntersectionObserver", class { observe() {} unobserve() {} disconnect() {} });
});
afterEach(() => { cleanup(); vi.restoreAllMocks(); vi.unstubAllGlobals(); });

describe("Birthday controls", () => {
  it("allows book navigation forward and back, stopping at the book boundaries", () => {
    render(<MemoryBook />);
    const previous = screen.getByRole("button", { name: "Previous page" });
    const next = screen.getByRole("button", { name: "Next page" });
    expect(previous).toBeDisabled();
    fireEvent.click(next);
    expect(previous).toBeEnabled();
    fireEvent.click(previous);
    expect(previous).toBeDisabled();
    for (let i = 0; i < 4; i += 1) fireEvent.click(next);
    expect(next).toBeDisabled();
    fireEvent.click(previous);
    expect(next).toBeEnabled();
  });

  it("uses Tap on a coarse-pointer device and Click on desktop", () => {
    const desktop = render(<MemoryBook />);
    expect(screen.getByText("Click the book to turn a page")).toBeDefined();
    desktop.unmount();
    const original = window.matchMedia;
    vi.spyOn(window, "matchMedia").mockImplementation((query) => ({ ...original(query), matches: query === "(pointer: coarse)" }));
    render(<MemoryBook />);
    expect(screen.getByText("Tap the book to turn a page")).toBeDefined();
  });

  it("offers replay only after all four balloons have popped", () => {
    const replay = vi.fn();
    render(<BalloonFinale onReplay={replay} />);
    expect(screen.queryByRole("button", { name: "Watch again" })).toBeNull();
    act(() => scroll.change?.(0.5));
    expect(screen.queryByRole("button", { name: "Watch again" })).toBeNull();
    act(() => scroll.change?.(0.9));
    fireEvent.click(screen.getByRole("button", { name: "Watch again" }));
    expect(replay).toHaveBeenCalledTimes(1);
  });
});