import { buildDesignTokens } from '@mesob/ui/lib/design-config';
import { themeConfig } from '@/lib/theme-config';

function toVars(tokens: Record<string, string>) {
  return Object.entries(tokens)
    .map(([key, value]) => `--${key}: ${value};`)
    .join(' ');
}

export function themeStyle() {
  const { light, dark } = buildDesignTokens(themeConfig);
  return `:root, :host { ${toVars(light)} } .dark { ${toVars(dark)} }`;
}
