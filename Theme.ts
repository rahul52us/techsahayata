/**
 * TypeScript references to the centralized CSS theme in src/app/theme.css.
 * Raw color values intentionally live only in that stylesheet.
 */
export const colors = {
  primary: "var(--theme-primary)",
  primaryHover: "var(--theme-primary-hover)",
  primaryActive: "var(--theme-primary-active)",
  secondary: "var(--theme-secondary)",
  secondaryHover: "var(--theme-secondary-hover)",
  secondaryActive: "var(--theme-secondary-active)",
  background: "var(--theme-background)",
  backgroundSubtle: "var(--theme-background-subtle)",
  backgroundDeep: "var(--theme-background-deep)",
  surface: "var(--theme-surface)",
  surfaceMuted: "var(--theme-surface-muted)",
  surfaceDark: "var(--theme-surface-dark)",
  surfaceDarkHover: "var(--theme-surface-dark-hover)",
  text: "var(--theme-text)",
  textMuted: "var(--theme-text-muted)",
  textSubtle: "var(--theme-text-subtle)",
  textInverse: "var(--theme-text-inverse)",
  border: "var(--theme-border)",
  borderStrong: "var(--theme-border-strong)",
  success: "var(--theme-success)",
  successHover: "var(--theme-success-hover)",
  warning: "var(--theme-warning)",
  warningHover: "var(--theme-warning-hover)",
  error: "var(--theme-error)",
  errorHover: "var(--theme-error-hover)",
  info: "var(--theme-info)",
  infoHover: "var(--theme-info-hover)",
  overlay: "var(--theme-overlay)",
  focusRing: "var(--theme-focus-ring)",
} as const;

export type ThemeColor = keyof typeof colors;

export default colors;
