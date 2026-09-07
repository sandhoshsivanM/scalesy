// SCALESY — shared content types.
import type { IconName } from '@/components/ui/Icon';

export interface WorkSection {
  heading: string;
  body: string;
}

/** A single headline figure on a case-study card. */
export interface CaseMetric {
  value: string;
  label: string;
}

export interface WorkProject {
  slug: string;
  outcome: string;
  metric: string;
  metricLabel: string;
  name: string;
  industry: string;
  location: string;
  year: string;
  services: string[];
  image: string;
  featured: boolean;
  excerpt: string;
  intro: string;
  sections: WorkSection[];
  /** Card metric tiles. Every value must already appear in `sections`. */
  metrics?: CaseMetric[];
  /** Shape of the illustrative card chart. Not data — see CaseSpark. */
  spark?: 'rise' | 'step' | 'plateau';
}

export interface Insight {
  slug: string;
  title: string;
  category: string;
  date: string; // ISO
  readingTime: string;
  excerpt: string;
  body: string[];
}

export interface Discipline {
  n: string;
  key: string;
  title: string;
  tagline: string;
  body: string;
  caps: string[];
  feeds: string;
}

export interface Service {
  title: string;
  summary: string;
  icon: IconName;
  /** Web address segment: /services/<slug>. Derived from the title by the sync. */
  slug: string;
  /** Google result title. Empty falls back to "<title> — Scalesy". */
  seoTitle: string;
  /** Meta description. Empty falls back to `summary`. */
  seoDescription: string;
  /** Opening paragraph on the service page. May be empty. */
  intro: string;
  /** Body sections. May be empty — the page renders without them. */
  sections: Array<{ heading: string; body: string }>;
}

export interface Testimonial {
  quote: string;
  name: string;
  role: string;
  company: string;
}

export interface Founder {
  name: string;
  role: string;
}

export interface Studio {
  statement: string[];
  founded: string;
  signature: string;
  image: string;
  founders: Founder[];
}

export interface ProofFigure {
  /** Stable key, so a subset can be selected by name rather than by index. */
  id: string;
  value?: string;
  count?: number;
  pad?: number;
  prefix?: string;
  suffix?: string;
  label: string;
  sub: string;
  /** Compact label for tight tiles (hero dashboard). Falls back to `label`. */
  short?: string;
  icon?: IconName;
}

export interface BookingFormConfig {
  formId: string;
  entries: Record<'name' | 'email' | 'phone' | 'company' | 'service' | 'message', string>;
  /**
   * Optional hidden attribution fields. Without them every enquiry arrives with
   * no idea which channel or page produced it. Each is sent only once the
   * matching Google Form question exists and its id is pasted in.
   */
  hiddenEntries?: Partial<Record<'source' | 'page', string>>;
  serviceOptions: string[];
}
