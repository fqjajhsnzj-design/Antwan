import projectThemeJson from '../config/theme.json';

export const DEFAULT_PROJECT_THEME = projectThemeJson;

export const DEFAULT_THEME_COLORS = {
  primary: projectThemeJson?.colors?.primary || '#7C3AED',
  accent: projectThemeJson?.colors?.accent || '#8B5CF6',
  balance: projectThemeJson?.colors?.balance || '#10B981',
  background: projectThemeJson?.colors?.background || '#0A0718',
  surface: projectThemeJson?.colors?.surface || '#120E2B',
  card: projectThemeJson?.colors?.card || '#171233',
  border: projectThemeJson?.colors?.border || '#2E1E5C',
  outline: projectThemeJson?.colors?.outline || '#8B5CF6',
  text: projectThemeJson?.colors?.text || '#FFFFFF',
  muted_text: projectThemeJson?.colors?.muted_text || '#CBD5E1',
  button_bg: projectThemeJson?.colors?.button_bg || '#7C3AED',
  button_text: projectThemeJson?.colors?.button_text || '#FFFFFF',
  category_title: projectThemeJson?.colors?.category_title || '#FFFFFF',
  product_title: projectThemeJson?.colors?.product_title || '#FFFFFF',
  product_price: projectThemeJson?.colors?.product_price || '#C4B5FD',
  spinner_arc: projectThemeJson?.colors?.spinner_arc || projectThemeJson?.spinner?.arcColor || '#7C3AED',
  spinner_gem: projectThemeJson?.colors?.spinner_gem || projectThemeJson?.spinner?.gemColor || '#8B5CF6',
};

export const THEME_COLOR_KEYS = Object.keys(DEFAULT_THEME_COLORS);

const CSS_VAR_MAP = {
  primary: '--es-primary',
  accent: '--es-accent',
  balance: '--es-balance',
  background: '--es-bg',
  surface: '--es-surface',
  card: '--es-card',
  border: '--es-border',
  outline: '--es-outline',
  text: '--es-text',
  muted_text: '--es-muted-text',
  button_bg: '--es-btn-bg',
  button_text: '--es-btn-text',
  category_title: '--es-cat-title',
  product_title: '--es-prod-title',
  product_price: '--es-prod-price',
  spinner_arc: '--es-spinner-arc',
  spinner_gem: '--es-spinner-gem',
};

export function isValidHexColor(val) {
  return typeof val === 'string' && /^#[0-9a-fA-F]{6}$/.test(val.trim());
}

export function resolveEffectiveThemeColors(settings = {}) {
  const fromSettings = settings?.theme_colors_json && typeof settings.theme_colors_json === 'object'
    ? settings.theme_colors_json
    : {};
  const merged = { ...DEFAULT_THEME_COLORS };
  for (const key of THEME_COLOR_KEYS) {
    if (isValidHexColor(fromSettings[key])) {
      merged[key] = fromSettings[key].trim().toUpperCase();
    }
  }
  return merged;
}

export function applyDynamicThemeCssVars(settings = {}) {
  if (typeof document === 'undefined') return;
  const resolved = resolveEffectiveThemeColors(settings);
  const rootStyle = document.documentElement.style;
  for (const [key, cssVar] of Object.entries(CSS_VAR_MAP)) {
    const hex = resolved[key];
    if (isValidHexColor(hex)) {
      rootStyle.setProperty(cssVar, hex);
    }
  }
  rootStyle.setProperty('--es-spinner-track', projectThemeJson?.spinner?.ringTrackColor || '#191436');
}

export function buildThemeConfigSnapshot(settings = {}) {
  const colors = resolveEffectiveThemeColors(settings);
  const homeCols = [3, 4, 5].includes(Number(settings?.home_columns))
    ? Number(settings.home_columns)
    : Number(projectThemeJson?.homeColumns || 4);
  return {
    version: Number(projectThemeJson?.version || 1),
    storeName: String(settings?.store_name || 'antwan-card'),
    defaultTheme: settings?.default_theme === 'light' ? 'light' : 'dark',
    homeColumns: homeCols,
    logoUrl: String(settings?.site_logo_url || projectThemeJson?.logoUrl || '').trim(),
    colors,
    spinner: {
      arcColor: colors.spinner_arc,
      gemColor: colors.spinner_gem,
      ringTrackColor: projectThemeJson?.spinner?.ringTrackColor || '#191436',
    },
  };
}
