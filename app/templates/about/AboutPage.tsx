import { Link } from 'react-router';
import {
  Target,
  CheckCircle,
  Users,
  MessageCircle,
  ScrollText,
  ChefHat,
  Sparkles,
  ConciergeBell,
  Repeat,
  ShieldCheck,
  Thermometer,
  WheatOff,
  CalendarCheck,
} from 'lucide-react';
import { motion, MotionConfig, type Variants } from 'framer-motion';
import { ImageWithFallback } from '~/components/fig/ImageWithFallback';
import { Testimonials } from './Testimonials';
import aboutUs from "../../assets/about-us.jpg";
import heroBg from "../../assets/hero-culinary.jpg";

export function AboutPage() {
  const teamMembers = [
    {
      name: 'Mrs. Tomilola Ogunkelu',
      role: 'Founder & Culinary Director',
      image: 'https://images.unsplash.com/photo-1769955817432-641929f613f0?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjdWxpbmFyeSUyMGNoZWYlMjBjb29raW5nJTIwa2l0Y2hlbiUyMHByb2Zlc3Npb25hbHxlbnwxfHx8fDE3NzI4MDI4ODV8MA&ixlib=rb-4.1.0&q=80&w=1080',
    },
    {
      name: 'Chef Tobi',
      role: 'Production Lead',
      image: 'https://images.unsplash.com/photo-1769812343875-c40f9ec7f846?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3ZWRkaW5nJTIwY2F0ZXJpbmclMjBmb29kJTIwZWxlZ2FudCUyMGV2ZW50fGVufDF8fHx8MTc3MjgwMjg4Nnww&ixlib=rb-4.1.0&q=80&w=1080',
    },
    {
      name: 'Olamide Benedict',
      role: 'Event Coordination Lead',
      image: 'https://images.unsplash.com/photo-1760594308930-06b631dd916b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmaW5lJTIwZGluaW5nJTIwc21hbGwlMjBwbGF0ZXMlMjBlbGVnYW50JTIwZm9vZHxlbnwxfHx8fDE3NzI4MDI4ODV8MA&ixlib=rb-4.1.0&q=80&w=1080',
    },
  ];

  const services = [
    {
      title: 'Luxury Canapé Catering',
      description: 'Curated small bites designed for refined celebrations and high-touch events.',
      features: [
        'Passed canapé service',
        'Curated tasting selections',
        'Bespoke dietary-conscious options',
      ],
    },
    {
      title: 'Private Celebrations',
      description: 'We design menus for weddings, engagement soirées, hen nights, intimate dinners, and milestone gatherings.',
      features: [
        'Harmonious flavor profiles',
        'Beautiful presentation',
        'Atmospheric coordination',
      ],
    },
    {
      title: 'Corporate & Brand Events',
      description: 'For launches, receptions, executive meetings, and networking gatherings.',
      features: [
        'Sophisticated brand alignment',
        'Discreet timing',
        'Polished execution',
      ],
    },
    {
      title: 'Branded Lunch Boxes',
      description: 'Thoughtfully curated boxed meals designed for corporate events and conferences.',
      features: [
        'Elegantly packaged',
        'Balanced flavors',
        'Brand customization available',
      ],
    },
    {
      title: 'Dessert & Confection Collection',
      description: 'Refined confections created with balance and subtlety.',
      features: [
        'Mini tartlets',
        'Signature cheesecakes',
        'Seasonal collections',
      ],
    },
  ];

  const approach = [
    {
      step: 'Consultation',
      description: 'Understanding tone and intention',
      icon: MessageCircle,
    },
    {
      step: 'Curation',
      description: 'Composing a cohesive menu selected by the client or recommended by us',
      icon: ScrollText,
    },
    {
      step: 'Production',
      description: 'Disciplined kitchen execution',
      icon: ChefHat,
    },
    {
      step: 'Quality Refinement',
      description: 'Final tasting and visual review',
      icon: Sparkles,
    },
    {
      step: 'Service',
      description: 'Seamless delivery',
      icon: ConciergeBell,
    },
  ];

  const standards = [
    {
      title: 'Consistency',
      description: 'Every bite tastes and looks as it did at your tasting, from the first canapé to the last.',
      icon: Repeat,
    },
    {
      title: 'Food Safety Compliance',
      description: 'Hygienic preparation, careful handling and clean storage at every stage, from our kitchen to your venue.',
      icon: ShieldCheck,
    },
    {
      title: 'Temperature Integrity',
      description: 'Hot food held hot, cold food held cold, so each dish is served exactly as intended.',
      icon: Thermometer,
    },
    {
      title: 'Allergen Awareness',
      description: 'Ingredients tracked and clearly communicated, so every guest can eat with confidence.',
      icon: WheatOff,
    },
    {
      title: 'Event-Ready Coordination',
      description: 'We work to your run of show, arriving prepared and serving on time, without disruption.',
      icon: CalendarCheck,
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

  return (
    <div className="overflow-hidden">
      {/* Hero Section */}
      <section className="relative py-20 lg:py-32 bg-cover bg-center"
  style={{ backgroundImage: `url(${heroBg})` }}>
   {/* Overlay gradient */}
  <div className="absolute inset-0 bg-black/70"></div>
        <div className="container mx-auto px-4 z-10 relative sm:px-6 lg:px-8 text-center">
          <h1 
            className="text-4xl lg:text-6xl mb-6 "
            style={{ fontFamily: 'var(--font-headline)', color: '#fff' }}
          >
            About Petite Platter
          </h1>
          <div className="w-24 h-1 rounded-full mx-auto mb-6" style={{ backgroundColor: '#fff' }}></div>
          <p className="text-lg lg:text-xl max-w-3xl mx-auto leading-relaxed text-[#fff]">
            A boutique culinary studio creating refined small bites and thoughtfully composed dishes
            for beautifully considered events
          </p>
        </div>
      </section>

      {/* Main About Content */}
      <section className="py-16 lg:py-24 bg-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center mb-16">
            <div className="order-2 lg:order-1">
              <h2 
                className="text-3xl lg:text-4xl mb-6"
                style={{ fontFamily: 'var(--font-headline)', color: '#7F371F' }}
              >
                Our Story
              </h2>
              <div className="space-y-4 text-base lg:text-lg text-gray-700 leading-relaxed">
                <p>
                  Petite Platter is a boutique culinary studio creating refined small bites and
                  thoughtfully composed dishes for beautifully considered events. We specialise in
                  elevated canapés, curated small plates, and discreet after-party food service —
                  each designed with intention, balance, and precision.
                </p>
                <p>
                  Our menus merge global culinary influence with a subtle Nigerian feeling, layered
                  spice, quiet smokiness, and our minimalist contemporary presentation.
                </p>
                <p>
                  Whether serving at weddings, corporate receptions, private dinners, late-night
                  celebrations, or office lunches — our approach remains the same: composed,
                  consistent, disciplined and detail-driven.
                </p>
                <p>
                  We operate with a production system that prioritises consistency, temperature
                  integrity, allergen awareness, and seamless coordination. Creativity is supported
                  by process, allowing each event to feel effortless while being meticulously
                  executed.
                </p>
              </div>
            </div>
            <div className="order-1 lg:order-2 h-[400px] lg:h-[500px] rounded-lg overflow-hidden shadow-2xl">
              <ImageWithFallback
                src={aboutUs}
                alt="The Petite Platter team plating canapés in the kitchen"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Mission Statement */}
      <section className="py-16 lg:py-24" style={{ backgroundColor: '#7F371F' }}>
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <Target className="w-16 h-16 mx-auto mb-6" style={{ color: '#E8CAB0' }} />
          <h2 
            className="text-3xl lg:text-4xl mb-6"
            style={{ fontFamily: 'var(--font-headline)', color: '#E8CAB0' }}
          >
            Mission Statement
          </h2>
          <p className="text-lg lg:text-xl max-w-4xl mx-auto leading-relaxed" style={{ color: '#E8CAB0' }}>
            Petite Platter exists to create elevated small bites that feel composed, considered, and
            delicious — transforming gatherings into memorable culinary moments through detail and
            discipline.
          </p>
        </div>
      </section>

      {/* Services */}
      <section className="py-16 lg:py-24 bg-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12 lg:mb-16">
            <h2 
              className="text-3xl lg:text-5xl mb-6"
              style={{ fontFamily: 'var(--font-headline)', color: '#7F371F' }}
            >
              Our Services
            </h2>
            <p className="text-base lg:text-lg text-gray-700 max-w-2xl mx-auto">
              Comprehensive catering solutions designed for every occasion
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {services.map((service, index) => (
              <div
                key={index}
                className="p-6 lg:p-8 rounded-lg border-2 hover:shadow-xl transition-all duration-300"
                style={{ borderColor: '#E8CAB0', backgroundColor: '#FDFCFA' }}
              >
                <h3 className="text-xl lg:text-2xl mb-3" style={{ color: '#7F371F' }}>
                  {service.title}
                </h3>
                <p className="text-base text-gray-700 mb-4">{service.description}</p>
                <ul className="space-y-2">
                  {service.features.map((feature, idx) => (
                    <li key={idx} className="flex items-start gap-2 text-sm text-gray-600">
                      <CheckCircle size={18} className="flex-shrink-0 mt-0.5" style={{ color: '#9F5A3B' }} />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      <MotionConfig reducedMotion="user">
      {/* Our Approach */}
      <section className="relative py-20 lg:py-28 overflow-hidden" style={{ backgroundColor: '#E7E1D5' }}>
        {/* Soft decorative glow */}
        <div
          aria-hidden
          className="pointer-events-none absolute -top-32 left-1/2 -translate-x-1/2 w-[720px] h-[720px] rounded-full opacity-60 blur-3xl"
          style={{ background: 'radial-gradient(circle, #F5EDE3 0%, transparent 70%)' }}
        />
        <div className="container relative mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            className="text-center mb-14 lg:mb-20"
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.4 }}
          >
            <div className="flex items-center justify-center gap-3 mb-4">
              <span className="h-px w-10" style={{ backgroundColor: '#B87956' }} />
              <span className="text-xs lg:text-sm uppercase tracking-[0.3em]" style={{ color: '#9F5A3B' }}>
                How We Work
              </span>
              <span className="h-px w-10" style={{ backgroundColor: '#B87956' }} />
            </div>
            <h2
              className="text-3xl lg:text-5xl mb-5"
              style={{ fontFamily: 'var(--font-headline)', color: '#7F371F' }}
            >
              Our Approach
            </h2>
            <p className="text-base lg:text-lg text-gray-700 max-w-2xl mx-auto">
              Our process is structured yet unobtrusive
            </p>
          </motion.div>

          <ol className="relative grid grid-cols-1 lg:grid-cols-5 gap-10 lg:gap-6">
            {/* Connector line: vertical on mobile, horizontal on desktop */}
            <span
              aria-hidden
              className="lg:hidden absolute left-8 top-8 bottom-8 w-px"
              style={{ background: 'linear-gradient(to bottom, #B87956, #E8CAB0)' }}
            />
            <span
              aria-hidden
              className="hidden lg:block absolute top-8 left-[10%] right-[10%] h-px"
              style={{ background: 'linear-gradient(to right, #E8CAB0, #B87956, #E8CAB0)' }}
            />

            {approach.map((item, index) => {
              const Icon = item.icon;
              return (
                <motion.li
                  key={item.step}
                  className="group relative flex lg:flex-col items-start lg:items-center gap-5 lg:gap-0 lg:text-center"
                  variants={fadeUp}
                  custom={index}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true, amount: 0.3 }}
                >
                  <div
                    className="relative z-10 flex-shrink-0 w-16 h-16 rounded-full flex items-center justify-center bg-white border shadow-md transition-all duration-300 group-hover:-translate-y-1 group-hover:shadow-xl"
                    style={{ borderColor: '#E8CAB0' }}
                  >
                    <Icon className="w-7 h-7 transition-colors duration-300" style={{ color: '#9F5A3B' }} strokeWidth={1.5} />
                    <span
                      className="absolute -top-1 -right-1 w-6 h-6 rounded-full flex items-center justify-center text-[11px] font-semibold text-white"
                      style={{ backgroundColor: '#7F371F' }}
                    >
                      {index + 1}
                    </span>
                  </div>

                  <div className="flex-1 lg:mt-6 lg:px-2">
                    <span
                      className="block text-4xl lg:text-5xl leading-none mb-2 select-none"
                      style={{ fontFamily: 'var(--font-headline)', color: '#7F371F', opacity: 0.12 }}
                      aria-hidden
                    >
                      {String(index + 1).padStart(2, '0')}
                    </span>
                    <h3 className="text-xl lg:text-2xl mb-2" style={{ color: '#7F371F' }}>
                      {item.step}
                    </h3>
                    <p className="text-sm lg:text-base text-gray-700 leading-relaxed">{item.description}</p>
                  </div>
                </motion.li>
              );
            })}
          </ol>

          <motion.div
            className="mt-16 lg:mt-20 flex items-center justify-center gap-4"
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.6 }}
          >
            <span className="hidden sm:block h-px w-16" style={{ backgroundColor: '#B87956' }} />
            <p
              className="text-lg lg:text-2xl italic text-center max-w-2xl"
              style={{ fontFamily: 'var(--font-headline)', color: '#7F371F' }}
            >
              The goal is always the same: ease for you, excellence for your guests.
            </p>
            <span className="hidden sm:block h-px w-16" style={{ backgroundColor: '#B87956' }} />
          </motion.div>
        </div>
      </section>

      {/* Our Standards */}
      <section className="relative py-20 lg:py-28 overflow-hidden" style={{ backgroundColor: '#2C1810' }}>
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              'radial-gradient(ellipse at 15% 20%, rgba(159,90,59,0.35) 0%, transparent 55%), radial-gradient(ellipse at 90% 90%, rgba(184,121,86,0.18) 0%, transparent 50%)',
          }}
        />
        <div className="container relative mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
            {/* Intro column */}
            <motion.div
              className="lg:col-span-5 lg:sticky lg:top-32"
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.4 }}
            >
              <div className="flex items-center gap-3 mb-4">
                <span className="h-px w-10" style={{ backgroundColor: '#B87956' }} />
                <span className="text-xs lg:text-sm uppercase tracking-[0.3em]" style={{ color: '#E8CAB0' }}>
                  Behind the Scenes
                </span>
              </div>
              <h2
                className="text-3xl lg:text-5xl mb-5"
                style={{ fontFamily: 'var(--font-headline)', color: '#F5EDE3' }}
              >
                Our Standards
              </h2>
              <p className="text-base lg:text-lg leading-relaxed mb-10" style={{ color: 'rgba(232,202,176,0.85)' }}>
                Behind the beauty is structure. Every event runs on a production system built for
                consistency, safety and seamless coordination.
              </p>
              <blockquote className="border-l-2 pl-6 py-1" style={{ borderColor: '#B87956' }}>
                <p
                  className="text-xl lg:text-2xl italic leading-snug"
                  style={{ fontFamily: 'var(--font-headline)', color: '#E8CAB0' }}
                >
                  “Discipline allows creativity to shine.”
                </p>
              </blockquote>
            </motion.div>

            {/* Standards list */}
            <ul className="lg:col-span-7 divide-y" style={{ borderColor: 'rgba(232,202,176,0.15)' }}>
              {standards.map((standard, index) => {
                const Icon = standard.icon;
                return (
                  <motion.li
                    key={standard.title}
                    className="group flex items-start gap-5 lg:gap-6 py-7 first:pt-0 last:pb-0"
                    style={{ borderColor: 'rgba(232,202,176,0.15)' }}
                    variants={fadeUp}
                    custom={index}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, amount: 0.5 }}
                  >
                    <div
                      className="flex-shrink-0 w-14 h-14 rounded-xl flex items-center justify-center border transition-all duration-300 group-hover:scale-105"
                      style={{ borderColor: 'rgba(232,202,176,0.25)', backgroundColor: 'rgba(232,202,176,0.06)' }}
                    >
                      <Icon className="w-6 h-6" style={{ color: '#E8CAB0' }} strokeWidth={1.5} />
                    </div>
                    <div className="flex-1">
                      <div className="flex items-baseline gap-3 mb-1.5">
                        <span className="text-xs tracking-widest" style={{ color: '#B87956' }}>
                          {String(index + 1).padStart(2, '0')}
                        </span>
                        <h3
                          className="text-lg lg:text-xl transition-colors duration-300"
                          style={{ color: '#F5EDE3' }}
                        >
                          {standard.title}
                        </h3>
                      </div>
                      <p className="text-sm lg:text-base leading-relaxed" style={{ color: 'rgba(232,202,176,0.75)' }}>
                        {standard.description}
                      </p>
                    </div>
                  </motion.li>
                );
              })}
            </ul>
          </div>
        </div>
      </section>
      </MotionConfig>

      {/* Team */}
      <section className="py-16 lg:py-24" style={{ backgroundColor: '#FDFCFA' }}>
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12 lg:mb-16">
            <Users className="w-16 h-16 mx-auto mb-6" style={{ color: '#9F5A3B' }} />
            <h2 
              className="text-3xl lg:text-5xl mb-6"
              style={{ fontFamily: 'var(--font-headline)', color: '#7F371F' }}
            >
              Meet the Team
            </h2>
            <p className="text-base lg:text-lg text-gray-700 max-w-2xl mx-auto">
              The talented individuals behind every exceptional experience
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-12">
            {teamMembers.map((member, index) => (
              <div key={index} className="text-center group">
                <div className="relative h-80 mb-6 rounded-lg overflow-hidden shadow-lg">
                  <ImageWithFallback
                    src={member.image}
                    alt={member.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <h3 className="text-xl lg:text-2xl mb-2" style={{ color: '#7F371F' }}>
                  {member.name}
                </h3>
                <p className="text-base" style={{ color: '#9F5A3B' }}>
                  {member.role}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Testimonials />

      {/* CTA */}
      <section className="py-16 lg:py-24 bg-gradient-to-br from-[#9F5A3B] to-[#7F371F] text-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 
            className="text-3xl lg:text-5xl mb-6"
            style={{ fontFamily: 'var(--font-headline)' }}
          >
            Planning an Event with Intention?
          </h2>
          <p className="text-lg lg:text-xl mb-8 max-w-2xl mx-auto opacity-90">
            Let Petite Platter compose the details.
          </p>
          <Link
            to="/contact"
            className="inline-block px-8 py-4 bg-white rounded-md text-base lg:text-lg transition-all duration-200 hover:shadow-xl hover:scale-105"
            style={{ color: '#9F5A3B' }}
          >
            Enquire Now
          </Link>
        </div>
      </section>
    </div>
  );
}
