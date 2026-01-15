let element: HTMLTextAreaElement | null = null;

export function registerInputElement(node: HTMLTextAreaElement | null) {
  element = node;
}

export function getInputElement(): HTMLTextAreaElement {
  if (!element) throw new Error("Textarea element not registered yet");
  return element;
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
