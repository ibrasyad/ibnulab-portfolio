export type NavigationItem = { label: string; href: string };
export type HeaderScrollMode = 'smart' | 'always' | 'static';
export type HeaderBackgroundMode = 'scroll' | 'solid' | 'translucent';
export type MobileMenuMode = 'fullscreen' | 'drawer' | 'dropdown';
export type HeroComposition = 'split' | 'centered' | 'full-visual' | 'asymmetric';
export type HeroTextAlignment = 'left' | 'center';
export type ExternalLink = { label: string; href: string };

export const siteConfig = {
  name: 'Ibnulab',
  description: 'Data analytics, automation, and practical technology projects by a data analyst and tech educator. Notes on turning messy data into useful workflows, clearer decisions, and better learning experiences.',
  url: 'https://ibnulab.com',
  language: 'en',
  social: {
    // Dedicated site-wide editorial fallback; article cover images still take precedence.
    defaultImage: '/images/social/ibnulab-social-default.png',
    defaultImageAlt: 'Ibnulab editorial artwork with a botanical illustration and the words Exploring ideas, making things, and figuring it out along the way.',
  },
  navigation: [
    { label: 'Home', href: '/' },
    { label: 'Writing', href: '/writing/' },
    { label: 'About', href: '/about/' },
    { label: 'Contact', href: '/contact/' },
  ] satisfies NavigationItem[],
  header: {
    desktopHeight: '76px',
    mobileHeight: '60px',
    desktopPadding: '32px',
    mobilePadding: '20px',
    contentWidth: '1160px',
    scrollMode: 'smart' as HeaderScrollMode,
    backgroundMode: 'scroll' as HeaderBackgroundMode,
    mobileMenuMode: 'fullscreen' as MobileMenuMode,
    wordmark: {
      presentation: 'text-only' as 'symbol-and-text' | 'text-only',
      font: 'playfair' as 'playfair' | 'lora' | 'custom',
      customFontFamily: 'Georgia, serif',
      size: '24px',
      weight: 400,
      symbolSize: '28px',
      symbolGap: '10px',
      color: 'var(--color-ink)',
    },
    navigation: {
      fontFamily: 'var(--font-ui)',
      fontSize: '14px',
      fontWeight: 500,
      gap: '28px',
    },
    searchIconSize: '20px',
  },
  homepage: {
    hero: {
      eyebrow: 'A personal corner of the internet',
      headline: {
        lead: 'Exploring ideas, making things, and ',
        accent: 'figuring it out',
        script: 'along the way.',
      },
      supportingText: 'I’m a data analyst and tech educator building analytics workflows, automating reporting, and turning messy data into clearer decisions. I also share what I learn through practical projects and writing.',
      ctaLabel: 'Explore my writing',
      ctaHref: '/writing/',
      composition: 'split' as HeroComposition,
      textAlignment: 'left' as HeroTextAlignment,
      showImageOnMobile: true,
      // Intentionally independent from post covers; Studio's Media Library sets this path.
      image: { src: "/images/library/ibnulab-editorial-hero.webp", alt: "A sunlit desk with a notebook, books, a ceramic mug, and a leafy plant." },
    },
  },
  footer: {
    signoff: 'Made with curiosity, one step at a time.',
    links: [
      { label: 'LinkedIn', href: 'https://www.linkedin.com/in/ibnu-rasyad/' },
      { label: 'GitHub', href: 'https://github.com/ibrasyad' },
    ] as NavigationItem[],
  },
  contact: {
    email: 'ibnura96@gmail.com',
    links: [
      { label: 'LinkedIn', href: 'https://www.linkedin.com/in/ibnu-rasyad/' },
      { label: 'GitHub', href: 'https://github.com/ibrasyad' },
    ] as ExternalLink[],
  },
} as const;

export type SiteConfig = typeof siteConfig;
