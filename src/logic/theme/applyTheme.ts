export const applyTheme = (inverted: boolean) => {
  const root = document.documentElement;
  if (!root) return;
  root.classList.remove("theme-light", "theme-dark");
  root.className = inverted ? "theme-dark" : "theme-light";
};
