import { beforeEach, describe, expect, it, vi } from "vitest";
import { render, renderHook } from "@testing-library/react";
import { useTypingListener } from "./useTypingListener";
import TextareaComponent from "../components/Textarea";
import { getInputElement } from "../logic/input/inputElement";
import { press, withSettings } from "../../../test/helpers";

const getSettings = () => withSettings({});

describe("useTypingListener", () => {
  const setState = vi.fn();

  beforeEach(() => {
    setState.mockClear();
    render(<TextareaComponent />);
  });

  it("handles typing keys and stops their default action", () => {
    renderHook(() => useTypingListener(true, setState, getSettings));
    expect(press("a").defaultPrevented).toBe(true);
    expect(press(" ").defaultPrevented).toBe(true);
    expect(press("Backspace").defaultPrevented).toBe(true);
    expect(setState).toHaveBeenCalledTimes(3);
  });

  it("leaves shortcuts and other keys to the browser", () => {
    renderHook(() => useTypingListener(true, setState, getSettings));
    expect(press("r", { ctrlKey: true }).defaultPrevented).toBe(false);
    expect(press("F5").defaultPrevented).toBe(false);
    expect(press("Tab").defaultPrevented).toBe(false);
    expect(setState).not.toHaveBeenCalled();
  });

  it("repeats only Backspace while a key is held", () => {
    renderHook(() => useTypingListener(true, setState, getSettings));
    expect(press("a", { repeat: true }).defaultPrevented).toBe(true);
    press(" ", { repeat: true });
    expect(setState).not.toHaveBeenCalled();
    press("Backspace", { repeat: true });
    expect(setState).toHaveBeenCalledTimes(1);
  });

  it("brings focus back to the hidden input", () => {
    renderHook(() => useTypingListener(true, setState, getSettings));
    getInputElement().blur();
    press("a");
    expect(document.activeElement).toBe(getInputElement());
  });

  it("tracks Caps Lock", () => {
    const { result } = renderHook(() => useTypingListener(true, setState, getSettings));
    press("a", { modifierCapsLock: true });
    expect(result.current.capsLock).toBe(true);
    press("a");
    expect(result.current.capsLock).toBe(false);
  });

  it("ignores keys when disabled or unmounted", () => {
    const { rerender, unmount } = renderHook(
      ({ enabled }) => useTypingListener(enabled, setState, getSettings),
      { initialProps: { enabled: false } }
    );
    press("a");
    rerender({ enabled: true });
    unmount();
    press("a");
    expect(setState).not.toHaveBeenCalled();
  });
});

describe("getInputElement", () => {
  it("throws when the textarea is not mounted", () => {
    expect(() => getInputElement()).toThrow("not registered");
  });
});
