import { defineThemeSettings } from '../theming/presets.ts';

export const SITE_NAME = 'Tony Reeves';
export const SITE_LANG = 'en-GB';

export interface NavLink {
  label: string;
  href: string;
}

export const navLinks: NavLink[] = [
  { label: 'About', href: '/about/' },
  { label: 'Contact', href: '/contact/' },
];

/** Linked from the footer only. */
export const legalLinks: NavLink[] = [{ label: 'Privacy', href: '/privacy/' }];

export const socialLinks: (NavLink & { icon: 'linkedin' })[] = [
  { label: 'LinkedIn', href: 'https://www.linkedin.com/in/tonyreeves1/', icon: 'linkedin' },
];

/**
 * OpenSendForm. The key is a public form identifier, not a secret.
 * Tony's form needs its own key. While it is empty the contact page shows a gap, not a form.
 */
export const contactForm = {
  key: '',
  serviceUrl: 'https://app.opensendform.com',
  scriptVersion: '0.2.1',
};

/** The site's look: Paper colours, following the reader's light or dark setting. Nothing is adjustable. */
export const themeSettings = defineThemeSettings({
  preset: { default: 'paper', options: ['paper'], policy: 'locked' },
  mode: { default: 'system', options: ['light', 'dark', 'system'], policy: 'locked' },
  tint: { default: 0, policy: 'locked' },
});
