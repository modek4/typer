import { describe, expect, it, vi } from "vitest";
import { render } from "@testing-library/react";
import WordComponent from "./Word";
import { Word } from "../../../classes/Word";
import { Letter } from "../../../classes/Letter";

describe("WordComponent", () => {
  const word = new Word([new Letter("a", "correct"), new Letter("b", "incorrect"), new Letter("c")]);

  it("renders letter states and marks the next letter only in the active word", () => {
    const classes = (isActive: boolean) => {
      const props = { word, isActive, activeLetterIndex: 2, registerLetterRef: vi.fn(), wordIndex: 0 };
      const { container } = render(<WordComponent {...props} />);
      return [...container.querySelectorAll(".letter")].map((l) => l.className);
    };
    expect(classes(true)).toEqual(["letter correct", "letter incorrect", "letter pending"]);
    expect(classes(false)[2]).toBe("letter");
  });

  it("does not render again when its props stay the same", () => {
    // React calls the inline letter refs on every render, so they reveal re-renders.
    const registerLetterRef = vi.fn();
    const props = { word, isActive: false, activeLetterIndex: -1, registerLetterRef, wordIndex: 0 };
    const { rerender } = render(<WordComponent {...props} />);
    const calls = registerLetterRef.mock.calls.length;
    rerender(<WordComponent {...props} />);
    expect(registerLetterRef).toHaveBeenCalledTimes(calls);
    rerender(<WordComponent {...props} isActive activeLetterIndex={0} />);
    expect(registerLetterRef.mock.calls.length).toBeGreaterThan(calls);
  });
});
