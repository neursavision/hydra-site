export type Language = 'en' | 'pt';

export interface Translation {
  nav: {
    platform: string;
    how: string;
    cases: string;
    contact: string;
    cta: string;
  };
  hero: {
    badge: string;
    title1: string;
    title2: string;
    subtitle: string;
    ctaPrimary: string;
    ctaSecondary: string;
    badges: string[];
  };
  impact: {
    title: string;
    subtitle: string;
    stats: Array<{
      value: string;
      label: string;
      desc: string;
    }>;
  };
  how: {
    title: string;
    subtitle: string;
    steps: Array<{
      title: string;
      desc: string;
    }>;
  };
  cases: {
    title: string;
    items: Array<{
      title: string;
      desc: string;
    }>;
  };
  why: {
    title: string;
    items: Array<{
      title: string;
      desc: string;
    }>;
  };
  platform: {
    title: string;
    subtitle: string;
    desc: string;
    features: string[];
  };
  contact: {
    title: string;
    subtitle: string;
    form: {
      name: string;
      company: string;
      email: string;
      message: string;
      submit: string;
    };
    location: string;
  };
}