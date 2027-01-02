export function isIos(userAgent: string, maxTouchPoints: number): boolean {
  // iPadOS mengaku sebagai Mac, tetapi layarnya mendukung banyak sentuhan.
  return /iPhone|iPad|iPod/.test(userAgent) || (/Macintosh/.test(userAgent) && maxTouchPoints > 1);
}

export function isStandalone(): boolean {
  return (
    window.matchMedia("(display-mode: standalone)").matches ||
    (navigator as Navigator & { standalone?: boolean }).standalone === true
  );
}

export function needsIosInstall(): boolean {
  return isIos(navigator.userAgent, navigator.maxTouchPoints) && !isStandalone();
}
