import { Letter } from "../../domain/Letter";

let element: HTMLTextAreaElement | null = null;

export function registerInputElement(node: HTMLTextAreaElement | null) {
  element = node;
}

export function getInputElement(): HTMLTextAreaElement {
  if (!element) throw new Error("Textarea element not registered yet");
  return element;
}

export function setInputElementValue(value: string): void {
  const element = getInputElement();
  element.value = value;
}

export function appendToInputElementValue(value: string): void {
  const element = getInputElement();
  element.value += value;
}

export function clearInputElementValue(currentPressedLetters: Set<Letter>): void {
  const element = getInputElement();
  element.value = "";
  currentPressedLetters.clear();
}

export function removeLastCharFromInputElementValue(): void {
  const element = getInputElement();
  element.value = element.value.slice(0, -1);
}

export function getInputElementValue(): {
  inputValue: string;
  realInputValue: string;
} {
  const element = getInputElement();
  return {
    inputValue: element.value.slice(1),
    realInputValue: element.value,
  };
}

export function isInputElementFocused(): boolean {
  return document.activeElement === element;
}

export function focusInputElement(preventScroll = false): void {
  const element = getInputElement();
  element.focus({
    preventScroll,
  });
}
