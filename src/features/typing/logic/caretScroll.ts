const caretViewScroll = (caretY: number, container: HTMLDivElement) => {
  const padding = 40;

  const visibleTop = container.scrollTop;
  const visibleBottom = visibleTop + container.clientHeight;

  if (caretY < visibleTop + padding) {
    container.scrollTo({
      top: caretY - padding,
      behavior: "smooth",
    });
  } else if (caretY > visibleBottom - padding) {
    container.scrollTo({
      top: caretY - container.clientHeight + padding,
      behavior: "smooth",
    });
  }
};
export default caretViewScroll;
