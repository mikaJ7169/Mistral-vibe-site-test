export function getNextTabIndex(key: string, currentIndex: number, tabCount: number) {
  if (key === "ArrowRight" || key === "ArrowDown") return (currentIndex + 1) % tabCount;
  if (key === "ArrowLeft" || key === "ArrowUp") return (currentIndex - 1 + tabCount) % tabCount;
  if (key === "Home") return 0;
  if (key === "End") return tabCount - 1;
  return currentIndex;
}
