export type Testimonial = {
  quote: string;
  /** Client's name, or how they agreed to be credited (e.g. "Adaeze O."). */
  name?: string;
  /** Their role or relationship, e.g. "Bride" or "Head of Events, Acme Ltd". */
  role?: string;
  /** Kind of event catered, e.g. "Wedding Reception". */
  event?: string;
  /** Month and year of the event, e.g. "Oct 2026". */
  date?: string;
  /** 1–5 */
  rating?: number;
  /**
   * Sample content used only to preview the layout in local development.
   * Sample entries are never rendered in production builds.
   */
  sample?: boolean;
};

/**
 * Only add real testimonials here, with the client's permission to publish
 * their words and the way they are credited.
 */
const realTestimonials: Testimonial[] = [
  { quote: 'A beautifully curated experience from beginning to end.' },
  { quote: 'The level of detail and composure was remarkable.' },
  { quote: 'Flawless execution and refined presentation.' },
];

/**
 * SAMPLE DATA. Not real clients. Shown in `npm run dev` only, to preview the
 * design with fully attributed reviews. Replace with real, client-approved
 * testimonials in `realTestimonials` above.
 */
const sampleTestimonials: Testimonial[] = [
  {
    quote:
      'From the tasting to the final canapé, every detail was handled with quiet confidence. Our guests are still talking about the duck crostini.',
    name: 'Sample Client A',
    role: 'Bride',
    event: 'Wedding Reception',
    date: 'Nov 2026',
    rating: 5,
    sample: true,
  },
  {
    quote:
      'They delivered 200 branded lunch boxes on schedule, beautifully packed and still at the right temperature. Effortless for our team.',
    name: 'Sample Client B',
    role: 'Events Manager',
    event: 'Corporate Conference',
    date: 'Oct 2026',
    rating: 5,
    sample: true,
  },
  {
    quote:
      'The after-party bites were exactly what the night needed: elegant, generous and served without any fuss.',
    name: 'Sample Client C',
    role: 'Host',
    event: 'Private Birthday',
    date: 'Sep 2026',
    rating: 5,
    sample: true,
  },
  {
    quote:
      'They understood the tone of our product launch immediately. The menu felt like an extension of the brand.',
    name: 'Sample Client D',
    role: 'Brand Lead',
    event: 'Product Launch',
    date: 'Aug 2026',
    rating: 4,
    sample: true,
  },
];

export const testimonials: Testimonial[] = import.meta.env.DEV
  ? [...sampleTestimonials, ...realTestimonials]
  : realTestimonials;
