// Central design tokens for every view. Both palettes share typography, radii
// and layout so components can switch themes without conditional styles.
// The UI is intentionally flat: solid fills and 1px borders, never gradients.

const shared = {
  fonts: {
    body: "'Inter Variable', -apple-system, BlinkMacSystemFont, 'Segoe UI', 'Helvetica Neue', Helvetica, Arial, sans-serif",
    display:
      "'Inter Variable', -apple-system, BlinkMacSystemFont, 'Segoe UI', 'Helvetica Neue', Helvetica, Arial, sans-serif",
    mono: "'SF Mono', ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, 'Liberation Mono', monospace",
  },
  radii: {
    sm: '4px',
    md: '6px',
    lg: '8px',
    xl: '10px',
    pill: '980px',
  },
  layout: {
    sidebar: '264px',
    contentMax: '1120px',
  },
}

export const THEME_MODES = ['system', 'dark', 'light']
export const THEME_STORAGE_KEY = 'pokemon-wiki-theme'

export const themes = {
  // Light palette inspired by ArchWiki / MediaWiki documentation pages.
  light: {
    name: 'light',
    ...shared,
    colors: {
      bg: '#ffffff',
      bgSecondary: '#f6f7f9',
      bgTertiary: '#fbfcfd',
      surface: '#ffffff',
      surfaceMuted: '#f6f7f9',
      surfaceHover: '#eef1f5',
      border: '#a2a9b1',
      borderSoft: '#d9dee4',
      text: '#202122',
      textSecondary: '#54595d',
      textTertiary: '#72777d',
      accent: '#3366cc',
      accentHover: '#2a4b8d',
      accentSoft: '#eaf3ff',
      accentBorder: '#9bb8ea',
      link: '#3366cc',
      onAccent: '#ffffff',
      success: '#1b7a4b',
      successSoft: '#e7f4ed',
      successBorder: '#9fd3b8',
      warning: '#8a5a00',
      warningSoft: '#fff6e0',
      warningBorder: '#e2c07a',
      danger: '#b32424',
      dangerSoft: '#fee7e6',
      dangerBorder: '#efb4b4',
      codeBg: '#f6f8fa',
      codeBorder: '#c8ccd1',
      codeBlockBg: '#f8f9fa',
      artTile: '#f6f7f9',
      sidebarBg: '#f6f7f9',
      red: '#e3350d',
    },
  },
  // Dark palette: neutral charcoal surfaces with accessible blue accents.
  dark: {
    name: 'dark',
    ...shared,
    colors: {
      bg: '#0f1318',
      bgSecondary: '#151b22',
      bgTertiary: '#121820',
      surface: '#151b22',
      surfaceMuted: '#11171e',
      surfaceHover: '#1d2630',
      border: '#33404d',
      borderSoft: '#242f3a',
      text: '#e6ebf1',
      textSecondary: '#a7b2bf',
      textTertiary: '#7f8b99',
      accent: '#6ea8ff',
      accentHover: '#9bc5ff',
      accentSoft: 'rgba(110, 168, 255, 0.12)',
      accentBorder: 'rgba(110, 168, 255, 0.42)',
      link: '#7db4ff',
      onAccent: '#08111f',
      success: '#5fd08a',
      successSoft: 'rgba(95, 208, 138, 0.12)',
      successBorder: 'rgba(95, 208, 138, 0.35)',
      warning: '#f2c94c',
      warningSoft: 'rgba(242, 201, 76, 0.1)',
      warningBorder: 'rgba(242, 201, 76, 0.32)',
      danger: '#ff8a80',
      dangerSoft: 'rgba(255, 138, 128, 0.12)',
      dangerBorder: 'rgba(255, 138, 128, 0.34)',
      codeBg: '#1b232d',
      codeBorder: '#33404d',
      codeBlockBg: '#121820',
      artTile: '#eef1f5',
      sidebarBg: '#131920',
      red: '#e3350d',
    },
  },
}

export default themes
