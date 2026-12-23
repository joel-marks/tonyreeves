import { defineThemeSettings, presetIds } from '../theming/presets.ts';

export const SITE_NAME = 'Tony Reeves';
export const SITE_LANG = 'en-GB';

export interface NavLink {
  label: string;
  href: string;
}

export const navLinks: NavLink[] = [
  { label: 'About', href: '/about/' },
  { label: 'Contact', href: '/#contact' },
];

/** Linked from the footer only. */
export const legalLinks: NavLink[] = [{ label: 'Privacy', href: '/privacy/' }];

export const socialLinks: (NavLink & { icon: 'linkedin' })[] = [
  { label: 'LinkedIn', href: 'https://www.linkedin.com/in/tonyreeves1/', icon: 'linkedin' },
];

/** OpenSendForm. The key is a public form identifier, not a secret. */
export const contactForm = {
  key: 'osf_d015bed4aae64802905d2e0f6e93c7ae',
  serviceUrl: 'https://app.opensendform.com',
  scriptVersion: '0.5.4',
};

/** The site's look. To change it, see src/theming/README.md. */
export const themeSettings = defineThemeSettings({
  preset: { default: 'paper', options: presetIds, policy: 'adjustable' },
  mode: { default: 'system', options: ['light', 'dark', 'system'], policy: 'adjustable' },
  tint: { default: 0, policy: 'adjustable' },
});
