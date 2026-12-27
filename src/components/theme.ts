export const COLORS = { light: "#ffffff", dark: "#0e0f12" } as const;

export function applyTheme(theme: keyof typeof COLORS) {
  document.documentElement.dataset.theme = theme;
  document.querySelectorAll('meta[name="theme-color"]').forEach((m) => m.setAttribute("content", COLORS[theme]));
}
