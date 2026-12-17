import { beforeEach, describe, expect, it, vi } from "vitest";
import { act, fireEvent, render, screen } from "@testing-library/react";
import App from "./App";
import { advance, letters, mockWords, press, shownWords, typeText } from "../test/helpers";
import { saveSettings } from "../features/settings/storage/save";
import { defaultTypingSettings } from "../types/TypingSettings";

// 250 distinct three-letter words: "aaa", "aab", "aac"...
const POOL = Array.from({ length: 250 }, (_, i) =>
  [i / 676, i / 26, i].map((n) => String.fromCharCode(97 + (Math.floor(n) % 26))).join("")
);

const open = async () => {
  render(<App />);
  await advance(0);
};

const classOf = (index: number) => letters()[index].className;
const correctLetters = () => document.querySelectorAll(".letter.correct");
const summary = () => screen.queryByText(/^Typing \d+ seconds$/);
const openSettings = () => act(() => screen.getAllByRole("button")[2].focus());

describe("App", () => {
  let fetchMock: ReturnType<typeof mockWords>;

  beforeEach(() => {
    vi.useFakeTimers();
    fetchMock = mockWords(POOL);
  });

  it("loads a page of words and waits for the first key", async () => {
    await open();
    expect(fetchMock).toHaveBeenCalledWith("./assets/texts/pl/10k.json");
    expect(shownWords()).toHaveLength(100);
    await advance(5000);
    expect(screen.getByText("15s")).toBeTruthy();
    expect(screen.getByText("WPM: 0")).toBeTruthy();
  });

  it("colours letters immediately and reverts them on Backspace", async () => {
    await open();
    press(shownWords()[0][0]);
    press("ż");
    expect(classOf(0)).toContain("correct");
    expect(classOf(1)).toContain("incorrect");
    expect(classOf(2)).toContain("pending");
    expect(screen.getByText("Accuracy: 50.00%")).toBeTruthy();
    press("Backspace");
    expect(classOf(1)).toBe("letter pending");
    expect(classOf(2)).toBe("letter");
    expect(screen.getByText("Accuracy: 50.00%")).toBeTruthy();
  });

  it("keeps the clock and speed running during uninterrupted typing", async () => {
    await open();
    const text = shownWords().join(" ");
    for (let i = 0; i < 50; i++) {
      press(text[i]);
      await advance(100);
    }
    // 50 characters are 10 words, typed in 5 s.
    expect(screen.getByText("10s")).toBeTruthy();
    expect(Number(screen.getByText(/^WPM/).textContent!.split(" ")[1])).toBeCloseTo(120, -1);
  });

  it("ends on time while keys are still coming and ignores later ones", async () => {
    await open();
    const text = shownWords().join(" ");
    for (let i = 0; i < 149; i++) {
      press(text[i]);
      await advance(100);
    }
    expect(summary()).toBeNull();
    await advance(100);
    expect(summary()).toBeTruthy();
    const typed = correctLetters().length;
    typeText(text.slice(149, 155));
    expect(correctLetters()).toHaveLength(typed);
  });

  it("shows the next page after the last word", async () => {
    await open();
    const firstPage = shownWords();
    typeText(firstPage.join(" ") + " ");
    expect(shownWords()).toHaveLength(100);
    expect(shownWords().filter((word) => firstPage.includes(word))).toEqual([]);
    expect(classOf(0)).toBe("letter pending");
  });

  it("restarts with Escape, from the dock and by closing the summary", async () => {
    await open();
    const expectFreshRun = async () => {
      await advance(0);
      expect(correctLetters()).toHaveLength(0);
      expect(screen.getByText("15s")).toBeTruthy();
      expect(summary()).toBeNull();
    };
    press(shownWords()[0][0]);
    press("Escape");
    await expectFreshRun();

    press(shownWords()[0][0]);
    fireEvent.click(screen.getAllByRole("button")[0]);
    await expectFreshRun();

    press(shownWords()[0][0]);
    await advance(15000);
    fireEvent.click(screen.getByRole("button", { name: "Close" }));
    await expectFreshRun();
    expect(fetchMock).toHaveBeenCalledTimes(4);
  });

  it("does not let the previous run's clock end a restarted one", async () => {
    await open();
    press(shownWords()[0][0]);
    await advance(14000);
    press("Escape");
    await advance(0);
    press(shownWords()[0][0]);
    await advance(2000);
    expect(summary()).toBeNull();
    expect(screen.getByText("13s")).toBeTruthy();
  });

  it("switches the theme without touching the text", async () => {
    await open();
    const before = shownWords();
    expect(document.documentElement.className).toBe("theme-light");
    fireEvent.click(screen.getAllByRole("button")[1]);
    await advance(0);
    expect(document.documentElement.className).toBe("theme-dark");
    expect(shownWords()).toEqual(before);
  });

  it("cycles the speed unit", async () => {
    await open();
    fireEvent.click(screen.getByText("WPM: 0"));
    expect(screen.getByText("CPM: 0")).toBeTruthy();
  });

  it("loads new text when a text setting changes", async () => {
    await open();
    openSettings();
    fireEvent.click(screen.getByLabelText(/^Numerical/));
    await advance(0);
    expect(fetchMock).toHaveBeenCalledTimes(2);
  });

  it("applies caret style and time without reloading the text", async () => {
    await open();
    openSettings();
    fireEvent.click(screen.getByRole("button", { name: "underline" }));
    expect(document.querySelector<HTMLElement>(".caret")!.style.height).toBe("2px");
    fireEvent.click(screen.getByText("60s"));
    await advance(500);
    // Once on the slider and once on the timer.
    expect(screen.getAllByText("60s")).toHaveLength(2);
    expect(fetchMock).toHaveBeenCalledTimes(1);
  });

  it("keeps a setting toggled right after the panel opens", async () => {
    await open();
    openSettings();
    await advance(100);
    fireEvent.click(screen.getByLabelText(/^Monkeytype/));
    await advance(1000);
    expect(screen.getByLabelText<HTMLInputElement>(/^Monkeytype/).checked).toBe(true);
  });

  it("warns about Caps Lock unless the warning is off", async () => {
    await open();
    press("CapsLock", { modifierCapsLock: true });
    expect(screen.getByText("Caps Lock")).toBeTruthy();
    openSettings();
    fireEvent.click(screen.getByLabelText(/^Caps Lock warning/));
    expect(screen.queryByText("Caps Lock")).toBeNull();
  });

  it("restores saved settings", async () => {
    saveSettings({ ...defaultTypingSettings, time: 60, unit: "cps", inverted: true });
    await open();
    expect(screen.getByText("60s")).toBeTruthy();
    expect(screen.getByText("CPS: 0")).toBeTruthy();
    expect(document.documentElement.className).toBe("theme-dark");
  });

  it("offers a retry when the words cannot be loaded", async () => {
    vi.spyOn(console, "error").mockImplementation(() => {});
    vi.stubGlobal("fetch", vi.fn().mockRejectedValue(new Error("offline")));
    await open();
    expect(screen.getByRole("alert").textContent).toContain("Could not load the words");
    mockWords(POOL);
    fireEvent.click(screen.getByRole("button", { name: "Try again" }));
    await advance(0);
    expect(screen.queryByRole("alert")).toBeNull();
    expect(shownWords()).toHaveLength(100);
  });

  it("asks for a larger window when there is too little room", async () => {
    await open();
    act(() => {
      window.innerWidth = 700;
      window.dispatchEvent(new Event("resize"));
    });
    expect(screen.getByText(/Please enlarge the window/)).toBeTruthy();
  });
});
