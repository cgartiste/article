
export type Language = 'FR' | 'EN' | 'ES' | 'IT' | 'PT' | 'DE';

export interface ArticleContent {
  badge: string;
  title: string;
  subtitle: string;
  intro: string;
  stat1: { num: string; label: string };
  stat2: { num: string; label: string };
  stat3: { num: string; label: string };
  toc: {
    title: string;
    items: {
      definition: string;
      benefits: string;
      mechanism: string;
      dosage: string;
      safety: string;
      combos: string;
      comparison: string;
    }
  };
  definition: {
    title: string;
    p1: string;
    p2: string;
    compoundsTitle: string;
    c1: { title: string; desc: string };
    c2: { title: string; desc: string };
    c3: { title: string; desc: string };
  };
  ad1: {
    badge: string;
    title: string;
    benefits: string[];
    cta: string;
    disclaimer: string;
    img: string;
    url: string;
  };
  benefits: {
    title: string;
    intro: string;
    b1: { title: string; desc: string };
    b2: { title: string; desc: string };
    b3: { title: string; desc: string };
    b4: { title: string; desc: string };
  };
  ad2: {
    badge: string;
    title: string;
    benefits: string[];
    cta: string;
    disclaimer: string;
    img: string;
    url: string;
  };
  dosage: {
    title: string;
    intro: string;
    d1: { title: string; value: string; desc: string };
    d3: { title: string; value: string; desc: string };
    timingTitle: string;
    t1: { icon: string; label: string; text: string };
    t2: { icon: string; label: string; text: string };
    t3: { icon: string; label: string; text: string };
    tip: string;
  };
  combos: {
    title: string;
    c1: { badge: string; title: string; desc: string };
    c2: { badge: string; title: string; desc: string };
    c3: { badge: string; title: string; desc: string };
    c4: { badge: string; title: string; desc: string };
  };
  ad3: {
    badge: string;
    title: string;
    benefits: string[];
    cta: string;
    disclaimer: string;
    img: string;
    url: string;
  };
  faq: {
    title: string;
    items: { q: string; a: string }[];
  };
  research: {
    title: string;
    intro: string;
    items: { title: string; source: string; link: string }[];
  };
  footer: {
    readingTime: string;
    updated: string;
    disclaimer: string;
  };
  comparison: {
    title: string;
    subtitle: string;
    headers: string[];
    products: { name: string; target: string; purity: string; sideEffects: string; price: string }[];
  };
  fiberSection: {
    title: string;
    desc: string;
  };
  taurineSection: {
    title: string;
    desc: string;
  };
  vegeSection: {
    title: string;
    desc: string;
  };
}
