import { motion, MotionConfig, type Variants } from 'framer-motion';
import canapesImg from '../../assets/canapes1.jpg';
import privateImg from '../../assets/seafood3.jpg';
import corporateImg from '../../assets/corporate-box3.jpg';
import lunchBoxImg from '../../assets/corporate-boxes3.jpg';
import dessertImg from '../../assets/sweet-option1.jpg';

export const services = [
  {
    title: 'Luxury Canapé Catering',
    image: canapesImg,
    description: 'Curated small bites designed for refined celebrations and high-touch events.',
    features: ['Passed canapé service', 'Curated tasting selections', 'Bespoke dietary-conscious options'],
  },
  {
    title: 'Private Celebrations',
    image: privateImg,
    description:
      'We design menus for weddings, engagement soirées, hen nights, intimate dinners, and milestone gatherings.',
    features: ['Harmonious flavor profiles', 'Beautiful presentation', 'Atmospheric coordination'],
  },
  {
    title: 'Corporate & Brand Events',
    image: corporateImg,
    description: 'For launches, receptions, executive meetings, and networking gatherings.',
    features: ['Sophisticated brand alignment', 'Discreet timing', 'Polished execution'],
  },
  {
    title: 'Branded Lunch Boxes',
    image: lunchBoxImg,
    description: 'Thoughtfully curated boxed meals designed for corporate events and conferences.',
    features: ['Elegantly packaged', 'Balanced flavors', 'Brand customization available'],
  },
  {
    title: 'Dessert & Confection Collection',
    image: dessertImg,
    description: 'Refined confections created with balance and subtlety.',
    features: ['Mini tartlets', 'Signature cheesecakes', 'Seasonal collections'],
  },
];

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 24 },
  visible: (i: number = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, delay: i * 0.12, ease: [0.22, 1, 0.36, 1] },
  }),
};

type Props = {
  title?: string;
  subtitle?: string;
};

export function ServicesSection({
  title = 'Our Services',
  subtitle = 'Comprehensive catering solutions designed for every occasion',
}: Props) {
  return (
    <section className="py-16 lg:py-24 bg-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12 lg:mb-16">
          <h2
            className="text-3xl lg:text-5xl mb-6"
            style={{ fontFamily: 'var(--font-headline)', color: '#7F371F' }}
          >
            {title}
          </h2>
          <p className="text-base lg:text-lg text-gray-700 max-w-2xl mx-auto">{subtitle}</p>
        </div>

        {/* 6-column grid on desktop: first row 3 cards, second row 2 wider cards, no gaps */}
        <MotionConfig reducedMotion="user">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-5 lg:gap-6">
            {services.map((service, index) => (
              <motion.article
                key={service.title}
                className={`group relative h-[340px] lg:h-[380px] rounded-2xl overflow-hidden shadow-md hover:shadow-2xl transition-shadow duration-500 ${
                  index < 3 ? 'lg:col-span-2' : 'lg:col-span-3'
                } ${index === services.length - 1 ? 'md:col-span-2 lg:col-span-3' : ''}`}
                variants={fadeUp}
                custom={index % 3}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.3 }}
              >
                <img
                  src={service.image}
                  alt=""
                  loading="lazy"
                  className="absolute inset-0 w-full h-full object-cover transition-transform duration-[1200ms] ease-out group-hover:scale-110"
                />
                {/* Gradient for legibility */}
                <div
                  className="absolute inset-0"
                  style={{
                    background:
                      'linear-gradient(to top, rgba(44,24,16,0.95) 0%, rgba(44,24,16,0.7) 40%, rgba(44,24,16,0.15) 75%, rgba(44,24,16,0.05) 100%)',
                  }}
                />
                {/* Warm tint on hover */}
                <div
                  className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                  style={{ backgroundColor: 'rgba(127,55,31,0.25)' }}
                />

                {/* Number badge */}
                <span
                  className="absolute top-4 left-4 px-2.5 py-1 rounded-full text-[11px] tracking-widest backdrop-blur-sm"
                  style={{
                    backgroundColor: 'rgba(253,252,250,0.15)',
                    color: '#F5EDE3',
                    border: '1px solid rgba(245,237,227,0.3)',
                  }}
                >
                  {String(index + 1).padStart(2, '0')}
                </span>

                {/* Content */}
                <div className="absolute inset-x-0 bottom-0 p-5 lg:p-6">
                  <h3 className="text-lg lg:text-xl mb-1.5" style={{ fontFamily: 'var(--font-headline)', color: '#F5EDE3' }}>
                    {service.title}
                  </h3>
                  <span
                    className="block h-px w-10 mb-3 transition-all duration-500 group-hover:w-20"
                    style={{ backgroundColor: '#B87956' }}
                  />
                  <p className="text-sm leading-relaxed mb-4" style={{ color: 'rgba(245,237,227,0.85)' }}>
                    {service.description}
                  </p>
                  <ul className="flex flex-wrap gap-1.5">
                    {service.features.map((feature) => (
                      <li
                        key={feature}
                        className="text-[11px] lg:text-xs px-2.5 py-1 rounded-full backdrop-blur-sm"
                        style={{
                          backgroundColor: 'rgba(245,237,227,0.12)',
                          color: '#F5EDE3',
                          border: '1px solid rgba(232,202,176,0.3)',
                        }}
                      >
                        {feature}
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.article>
            ))}
          </div>
        </MotionConfig>
      </div>
    </section>
  );
}
