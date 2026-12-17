import { describe, expect, it, vi } from "vitest";
import { act, render } from "@testing-library/react";
import CaretComponent from "./Caret";
import { CaretStyle, defaultTypingSettings } from "../../../types/TypingSettings";
import { withSettings } from "../../../test/helpers";

const box = (left: number, top: number, width: number, height: number) => {
  const el = document.createElement("div");
  el.getBoundingClientRect = () => ({ left, top, width, height }) as DOMRect;
  return el;
};

// Two 10x40 letters side by side in a container that starts at (100, 50).
const twoLetters = () => [[box(100, 50, 10, 40), box(110, 50, 10, 40)]];

const setup = (letterIndex: number, style: CaretStyle = "bar", words = twoLetters()) => {
  const { caret } = defaultTypingSettings;
  const props = {
    containerRef: { current: box(100, 50, 500, 300) },
    letterRefs: { current: words },
    activeWordIndex: 0,
    settings: withSettings({ caret: { ...caret, style, size: { ...caret.size, offsetX: 0 } } }),
  };
  const view = render(<CaretComponent {...props} activeLetterIndex={letterIndex} />);
  return {
    words,
    el: view.container.querySelector<HTMLElement>(".caret")!,
    move: (i: number) => view.rerender(<CaretComponent {...props} activeLetterIndex={i} />),
  };
};

describe("CaretComponent", () => {
  it("stands before the active letter and after the last one", () => {
    const { el, move } = setup(0);
    expect(el.style.transform).toBe("translate(0px, 0px)");
    move(1);
    expect(el.style.transform).toBe("translate(10px, 0px)");
    move(2);
    expect(el.style.transform).toBe("translate(20px, 0px)");
  });

  it("jumps without a transition", () => {
    expect(setup(0).el.style.transition).toBe("");
  });

  it("sizes itself to the style", () => {
    const size = ({ el }: ReturnType<typeof setup>) => [el.style.width, el.style.height];
    expect(size(setup(0, "bar"))).toEqual(["2px", "1.5em"]);
    expect(size(setup(0, "block"))).toEqual(["10px", "1.5em"]);
    const underline = setup(0, "underline");
    expect(size(underline)).toEqual(["10px", "2px"]);
    expect(underline.el.style.transform).toBe("translate(0px, 38px)");
  });

  it("copes with leftover refs of a longer word", () => {
    const words = [[box(100, 50, 10, 40), null as unknown as HTMLDivElement]];
    expect(setup(1, "bar", words).el.style.transform).toBe("translate(10px, 0px)");
  });

  it("follows the letter when the text re-wraps", () => {
    let resized = () => {};
    vi.stubGlobal(
      "ResizeObserver",
      class {
        constructor(callback: () => void) {
          resized = callback;
        }
        observe() {}
        disconnect() {}
      }
    );
    const { el, words } = setup(0);
    words[0][0] = box(100, 90, 10, 40);
    act(() => resized());
    expect(el.style.transform).toBe("translate(0px, 40px)");
  });

  it("blinks only when typing pauses", () => {
    vi.useFakeTimers();
    const { el, move } = setup(0);
    act(() => void vi.advanceTimersByTime(500));
    expect(el.className).not.toContain("caret-typing");
    move(1);
    expect(el.className).toContain("caret-typing");
  });
});
