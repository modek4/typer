import { describe, expect, it, vi } from "vitest";
import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import SummaryComponent from "./Summary";
import CountUp from "../logic/CountUp";
import TimerComponent from "../../timer/components/Timer";
import { Typing } from "../../../classes/Typing";
import { withSettings } from "../../../test/helpers";

const state = {
  ...Typing.initialState(),
  elapsedMs: 60_000,
  charsTyped: 310,
  correctChars: 300,
  errors: 10,
};

describe("SummaryComponent", () => {
  it("counts up to the results", { timeout: 15_000 }, async () => {
    const settings = withSettings({ time: 60 });
    render(<SummaryComponent state={state} settings={settings} onClose={vi.fn()} />);
    expect(screen.getByText("Typing 60 seconds")).toBeTruthy();
    const values = () => [...document.querySelectorAll(".count-up-text")].map((e) => e.textContent);
    const results = ["310", "96.77", "10", "60"];
    await waitFor(() => expect(values()).toEqual(results), { timeout: 12_000 });
  });

  it("uses the chosen unit and can be closed", () => {
    const onClose = vi.fn();
    const settings = withSettings({ unit: "cpm" });
    render(<SummaryComponent state={state} settings={settings} onClose={onClose} />);
    expect(screen.getByText("Speed (CPM)")).toBeTruthy();
    expect(screen.getByText("Characters per Minute")).toBeTruthy();
    fireEvent.click(screen.getByRole("button", { name: "Close" }));
    expect(onClose).toHaveBeenCalledOnce();
  });
});

describe("CountUp", () => {
  it("counts down, separates thousands and reports start and end", async () => {
    const props = { from: 0, to: 1500, direction: "down", duration: 0.1, separator: "." } as const;
    const onStart = vi.fn();
    const onEnd = vi.fn();
    const { container } = render(<CountUp {...props} onStart={onStart} onEnd={onEnd} />);
    expect(container.textContent).toBe("1.500");
    expect(onStart).toHaveBeenCalled();
    await waitFor(() => expect(onEnd).toHaveBeenCalled(), { timeout: 4000 });
    expect(container.textContent).toBe("0");
  });

  it("waits until it is allowed to start", () => {
    const onStart = vi.fn();
    render(<CountUp to={5} startWhen={false} onStart={onStart} />);
    expect(onStart).not.toHaveBeenCalled();
  });
});

describe("TimerComponent", () => {
  it("agrees with the summary and never goes below zero", () => {
    const onChangeUnit = vi.fn();
    render(<TimerComponent state={state} maxTimeSec={15} unit="wpm" onChangeUnit={onChangeUnit} />);
    expect(screen.getByText("Accuracy: 96.77%")).toBeTruthy();
    expect(screen.getByText("0s")).toBeTruthy();
    fireEvent.click(screen.getByText("WPM: 60"));
    expect(onChangeUnit).toHaveBeenCalledOnce();
  });
});
