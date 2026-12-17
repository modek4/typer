import { describe, expect, it, vi } from "vitest";
import { act, fireEvent, render, screen } from "@testing-library/react";
import SettingsComponent from "./Settings";
import { defaultTypingSettings, TypingSettings } from "../../../types/TypingSettings";
import { withSettings } from "../../../test/helpers";

const punctuation = { ...defaultTypingSettings.punctuation, enabled: true };

const setup = (patch: Partial<TypingSettings> = {}) => {
  const onChange = vi.fn();
  const view = render(<SettingsComponent settings={withSettings(patch)} onChange={onChange} />);
  return { onChange, ...view };
};

const checkbox = (label: RegExp) => screen.getByLabelText<HTMLInputElement>(label);

describe("SettingsComponent", () => {
  it("reflects the settings and locks capitals without punctuation", () => {
    setup({ monkeyType: { enabled: true } });
    expect(checkbox(/^Monkeytype/).checked).toBe(true);
    expect(checkbox(/^Capitals/).disabled).toBe(true);
    expect(checkbox(/^Caps Lock/).checked).toBe(true);
  });

  it.each([
    [/^Monkeytype/, "monkeyType"],
    [/^Punctuation/, "punctuation"],
    [/^Numerical/, "numerical"],
  ] as const)("toggles %s", (label, key) => {
    const { onChange } = setup();
    fireEvent.click(checkbox(label));
    const expected = { [key]: { ...defaultTypingSettings[key], enabled: true } };
    expect(onChange).toHaveBeenCalledWith(expected);
  });

  it("toggles capitals once punctuation is on", () => {
    const { onChange } = setup({ punctuation });
    fireEvent.click(checkbox(/^Capitals/));
    expect(onChange).toHaveBeenCalledWith({ capitals: { enabled: true } });
  });

  it("changes the caret style but keeps its size and colour", () => {
    const { onChange } = setup();
    const { caret } = defaultTypingSettings;
    expect(screen.getByRole("button", { name: "bar" }).getAttribute("aria-pressed")).toBe("true");
    fireEvent.click(screen.getByRole("button", { name: "block" }));
    expect(onChange).toHaveBeenCalledWith({ caret: { ...caret, style: "block" } });
  });

  it("saves only the final time after the slider settles", () => {
    vi.useFakeTimers();
    const { onChange } = setup();
    act(() => void vi.advanceTimersByTime(1000));
    expect(onChange).not.toHaveBeenCalled();
    fireEvent.change(screen.getByRole("slider"), { target: { value: "4" } });
    act(() => void vi.advanceTimersByTime(300));
    fireEvent.click(screen.getByText("90s"));
    act(() => void vi.advanceTimersByTime(500));
    expect(onChange.mock.calls).toEqual([[{ time: 90 }]]);
  });

  it("follows a time changed elsewhere", () => {
    const { rerender } = setup();
    rerender(<SettingsComponent settings={withSettings({ time: 5 })} onChange={vi.fn()} />);
    expect(screen.getByRole<HTMLInputElement>("slider").value).toBe("0");
  });
});
