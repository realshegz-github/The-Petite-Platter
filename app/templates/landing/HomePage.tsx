import { Link } from 'react-router';
import { ChefHat, Sparkles, Users, Award, Crosshair, Palette, Handshake, Gem } from 'lucide-react';
import { motion, MotionConfig, type Variants } from 'framer-motion';
import { ImageWithFallback } from '~/components/fig/ImageWithFallback';
import aboutUs from "../../assets/about-us.jpg";
import canapes2 from "../../assets/canapes2.jpg";
import smallPlate3 from "../../assets/small-plate3.jpg";
import sweetOption1 from "../../assets/sweet-option1.jpg";

export function HomePage() {
  const services = [
    {
      icon: Sparkles,
      title: 'Luxury Canapé Catering',
      description: 'Curated small bites designed for refined celebrations and high-touch events.',
    },
    {
      icon: Users,
      title: 'Private Celebrations',
      description: 'Weddings, engagement soirées, hen nights, and intimate milestone gatherings.',
    },
    {
      icon: ChefHat,
      title: 'Corporate Events',
      description: 'Professional catering for launches, receptions, and executive meetings.',
    },
    {
      icon: Award,
      title: 'Dessert Collection',
      description: 'Refined confections created with balance and subtlety.',
    },
  ];

  const values = [
    {
      icon: Crosshair,
      title: 'Precision in Execution',
      description: 'Every element timed, portioned and plated to a defined standard.',
    },
    {
      icon: Palette,
      title: 'Refined Creativity',
      description: 'Global technique with a subtle Nigerian accent and contemporary presentation.',
    },
    {
      icon: Handshake,
      title: 'Thoughtful Collaboration',
      description: 'We listen first, then shape each menu around your event and your guests.',
    },
    {
      icon: Gem,
      title: 'Consistency Without Compromise',
      description: 'The same care on the hundredth plate as on the first.',
    },
  ];

  const fadeUp: Variants = {
    hidden: { opacity: 0, y: 24 },
    visible: (i: number = 0) => ({
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, delay: i * 0.1, ease: [0.22, 1, 0.36, 1] },
    }),
  };

  return (
    <div className="">
      {/* Hero Section */}
     

      {/* About Preview Section */}
      <section className="py-16 lg:py-24 bg-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            <div className="space-y-6">
              <h2 
                className="text-3xl lg:text-5xl"
                style={{ fontFamily: 'var(--font-headline)', color: '#7F371F' }}
              >
                About Petite Platter
              </h2>
              <div className="w-20 h-1 rounded-full" style={{ backgroundColor: '#B87956' }}></div>
              <p className="text-base lg:text-lg leading-relaxed text-gray-700">
                Petite Platter is a boutique culinary studio creating refined small bites and
                thoughtfully composed dishes for beautifully considered events. We specialise in
                elevated canapés, curated small plates, and discreet after-party food service — each
                designed with intention, balance, and precision.
              </p>
              <p className="text-base lg:text-lg leading-relaxed text-gray-700">
                Our menus merge global culinary influence with a subtle Nigerian feeling, layered
                spice, quiet smokiness, and minimalist contemporary presentation.
              </p>
              <Link
                to="/about"
                className="inline-block px-6 py-3 rounded-md text-white transition-all duration-200 hover:shadow-lg"
                style={{ backgroundColor: '#9F5A3B' }}
              >
                Learn More About Us
              </Link>
            </div>
            <div className="relative h-100 lg:h-125 rounded-lg overflow-hidden shadow-2xl">
              <ImageWithFallback
                src={aboutUs}
                alt="The Petite Platter team plating canapés in the kitchen"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Commitment to Excellence */}
      <MotionConfig reducedMotion="user">
        <section className="relative py-20 lg:py-28 overflow-hidden" style={{ backgroundColor: '#E7E1D5' }}>
          <div
            aria-hidden
            className="pointer-events-none absolute -top-40 -left-40 w-[560px] h-[560px] rounded-full opacity-70 blur-3xl"
            style={{ background: 'radial-gradient(circle, #F5EDE3 0%, transparent 70%)' }}
          />
          <div className="container relative mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
              {/* Statement */}
              <motion.div
                className="lg:col-span-5"
                variants={fadeUp}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.4 }}
              >
                <div className="flex items-center gap-3 mb-4">
                  <span className="h-px w-10" style={{ backgroundColor: '#B87956' }} />
                  <span className="text-xs lg:text-sm uppercase tracking-[0.3em]" style={{ color: '#9F5A3B' }}>
                    Our Promise
                  </span>
                </div>
                <h2
                  className="text-3xl lg:text-5xl leading-tight mb-6"
                  style={{ fontFamily: 'var(--font-headline)', color: '#7F371F' }}
                >
                  Our Commitment to Excellence
                </h2>
                <p className="text-base lg:text-lg text-gray-700 leading-relaxed mb-8">
                  Excellence, for us, is in the detail. From ingredient selection to final plating,
                  every step is measured, refined, and intentional.
                </p>
                <blockquote className="border-l-2 pl-5 mb-10" style={{ borderColor: '#B87956' }}>
                  <p
                    className="text-lg lg:text-xl italic"
                    style={{ fontFamily: 'var(--font-headline)', color: '#7F371F' }}
                  >
                    Composed, consistent, disciplined and detail-driven.
                  </p>
                </blockquote>
                <Link
                  to="/about"
                  className="group inline-flex items-center gap-2 text-sm lg:text-base font-medium"
                  style={{ color: '#9F5A3B' }}
                >
                  <span className="border-b pb-0.5" style={{ borderColor: '#B87956' }}>
                    See how we work
                  </span>
                  <span className="transition-transform duration-200 group-hover:translate-x-1" aria-hidden>
                    →
                  </span>
                </Link>
              </motion.div>

              {/* Values */}
              <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-5 lg:gap-6">
                {values.map((value, index) => {
                  const Icon = value.icon;
                  return (
                    <motion.div
                      key={value.title}
                      className="group relative overflow-hidden bg-white rounded-2xl p-7 lg:p-8 border shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"
                      style={{ borderColor: '#E8CAB0' }}
                      variants={fadeUp}
                      custom={index}
                      initial="hidden"
                      whileInView="visible"
                      viewport={{ once: true, amount: 0.3 }}
                    >
                      <span
                        aria-hidden
                        className="absolute top-5 right-6 text-4xl leading-none select-none"
                        style={{ fontFamily: 'var(--font-headline)', color: '#7F371F', opacity: 0.1 }}
                      >
                        {String(index + 1).padStart(2, '0')}
                      </span>
                      <div
                        className="w-12 h-12 rounded-xl flex items-center justify-center mb-6 transition-colors duration-300"
                        style={{ backgroundColor: '#F5EDE3', border: '1px solid #E8CAB0' }}
                      >
                        <Icon size={22} strokeWidth={1.5} style={{ color: '#9F5A3B' }} />
                      </div>
                      <h3
                        className="text-lg lg:text-xl mb-2"
                        style={{ fontFamily: 'var(--font-headline)', color: '#7F371F' }}
                      >
                        {value.title}
                      </h3>
                      <p className="text-sm lg:text-base text-gray-700 leading-relaxed">{value.description}</p>
                      {/* Accent bar that grows on hover */}
                      <span
                        aria-hidden
                        className="absolute bottom-0 left-0 h-1 w-0 transition-all duration-500 group-hover:w-full"
                        style={{ background: 'linear-gradient(to right, #9F5A3B, #B87956)' }}
                      />
                    </motion.div>
                  );
                })}
              </div>
            </div>
          </div>
        </section>
      </MotionConfig>

      {/* Services Section */}
      <section className="py-16 lg:py-24 bg-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-12 lg:mb-16">
            <h2 
              className="text-3xl lg:text-5xl mb-6"
              style={{ fontFamily: 'var(--font-headline)', color: '#7F371F' }}
            >
              Our Services
            </h2>
            <p className="text-base lg:text-lg text-gray-700">
              Curated culinary experiences designed for refined celebrations
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12">
            {services.map((service, index) => {
              const Icon = service.icon;
              return (
                <div
                  key={index}
                  className="p-6 lg:p-8 rounded-lg border-2 hover:shadow-xl transition-all duration-300"
                  style={{ borderColor: '#E8CAB0' }}
                >
                  <div
                    className="w-14 h-14 rounded-full flex items-center justify-center mb-4"
                    style={{ backgroundColor: '#E8CAB0' }}
                  >
                    <Icon size={28} style={{ color: '#7F371F' }} />
                  </div>
                  <h3 className="text-xl lg:text-2xl mb-3" style={{ color: '#7F371F' }}>
                    {service.title}
                  </h3>
                  <p className="text-base text-gray-700 leading-relaxed">{service.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Featured Menu Preview */}
      <section className="py-16 lg:py-24" style={{ backgroundColor: '#FDFCFA' }}>
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-12 lg:mb-16">
            <h2 
              className="text-3xl lg:text-5xl mb-6"
              style={{ fontFamily: 'var(--font-headline)', color: '#7F371F' }}
            >
              Featured Selections
            </h2>
            <p className="text-base lg:text-lg text-gray-700">
              A glimpse into our refined culinary offerings
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                title: 'Luxury Canapés',
                image: canapes2,
                description: 'Elevated small bites crafted with precision',
              },
              {
                title: 'Small Plates',
                image: smallPlate3,
                description: 'Thoughtfully composed dishes',
              },
              {
                title: 'Desserts',
                image: sweetOption1,
                description: 'Refined confections with balance',
              },
            ].map((item, index) => (
              <div
                key={index}
                className="group cursor-pointer rounded-lg overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300"
              >
                <div className="relative h-64 overflow-hidden">
                  <ImageWithFallback
                    src={item.image}
                    alt={item.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
                  <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
                    <h3 className="text-xl lg:text-2xl mb-2" style={{ fontFamily: 'var(--font-headline)' }}>
                      {item.title}
                    </h3>
                    <p className="text-sm">{item.description}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
          <div className="text-center mt-12">
            <Link
              to="/menu"
              className="inline-block px-8 py-4 rounded-md text-white text-base lg:text-lg transition-all duration-200 hover:shadow-lg"
              style={{ backgroundColor: '#9F5A3B' }}
            >
              View Full Menu
            </Link>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 lg:py-24 bg-gradient-to-br from-[#9F5A3B] to-[#7F371F] text-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 
            className="text-3xl lg:text-5xl mb-6"
            style={{ fontFamily: 'var(--font-headline)' }}
          >
            Planning Something Beautiful?
          </h2>
          <p className="text-lg lg:text-xl mb-8 max-w-2xl mx-auto opacity-90">
            Let us curate your event with precision and understated elegance.
          </p>
          <Link
            to="/contact"
            className="inline-block px-8 py-4 bg-white rounded-md text-base lg:text-lg transition-all duration-200 hover:shadow-xl hover:scale-105"
            style={{ color: '#9F5A3B' }}
          >
            Enquire About Your Event
          </Link>
        </div>
      </section>
    </div>
  );
}
