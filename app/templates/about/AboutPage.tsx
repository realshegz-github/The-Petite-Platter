import { Link } from 'react-router';
import { Target, Heart, CheckCircle, Users } from 'lucide-react';
import { ImageWithFallback } from '~/components/fig/ImageWithFallback';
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
    },
    {
      step: 'Curation',
      description: 'Composing a cohesive menu selected by the client or recommended by us',
    },
    {
      step: 'Production',
      description: 'Disciplined kitchen execution',
    },
    {
      step: 'Quality Refinement',
      description: 'Final tasting and visual review',
    },
    {
      step: 'Service',
      description: 'Seamless delivery',
    },
  ];

  const standards = [
    'Consistency',
    'Food safety compliance',
    'Temperature integrity',
    'Allergen awareness',
    'Event-ready coordination',
  ];

  const testimonials = [
    'A beautifully curated experience from beginning to end.',
    'The level of detail and composure was remarkable.',
    'Flawless execution and refined presentation.',
  ];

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
                src="https://images.unsplash.com/photo-1760594308930-06b631dd916b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmaW5lJTIwZGluaW5nJTIwc21hbGwlMjBwbGF0ZXMlMjBlbGVnYW50JTIwZm9vZHxlbnwxfHx8fDE3NzI4MDI4ODV8MA&ixlib=rb-4.1.0&q=80&w=1080"
                alt="Fine dining presentation"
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

      {/* Our Approach */}
      <section className="py-16 lg:py-24" style={{ backgroundColor: '#E7E1D5' }}>
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12 lg:mb-16">
            <h2 
              className="text-3xl lg:text-5xl mb-6"
              style={{ fontFamily: 'var(--font-headline)', color: '#7F371F' }}
            >
              Our Approach
            </h2>
            <p className="text-base lg:text-lg text-gray-700 max-w-2xl mx-auto">
              Our process is structured yet unobtrusive
            </p>
          </div>
          <div className="flex flex-wrap gap-8 lg:gap-12 ">
            {approach.map((item, index) => (
              <div key={index} className="flex gap-4 max-w-[397px] lg:gap-6 mb-8 last:mb-0">
                <div
                  className="flex-shrink-0 w-12 h-12 lg:w-14 lg:h-14 rounded-full flex items-center justify-center text-xl lg:text-2xl font-bold"
                  style={{ backgroundColor: '#9F5A3B', color: 'white' }}
                >
                  {index + 1}
                </div>
                <div className="flex-1 pt-2">
                  <h3 className="text-xl lg:text-2xl mb-2" style={{ color: '#7F371F' }}>
                    {item.step}
                  </h3>
                  <p className="text-base text-gray-700">{item.description}</p>
                </div>
              </div>
            ))}
          </div>
          <div className="text-center mt-12">
            <p className="text-lg lg:text-xl italic" style={{ color: '#7F371F' }}>
              The goal is always the same: ease for you, excellence for your guests.
            </p>
          </div>
        </div>
      </section>

      {/* Standards */}
      <section className="py-16 lg:py-24 bg-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12 lg:mb-16">
            <h2 
              className="text-3xl lg:text-5xl mb-6"
              style={{ fontFamily: 'var(--font-headline)', color: '#7F371F' }}
            >
              Our Standards
            </h2>
            <p className="text-base lg:text-lg text-gray-700 max-w-2xl mx-auto">
              Behind the beauty is structure
            </p>
          </div>
          <div className="max-w-4xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {standards.map((standard, index) => (
              <div
                key={index}
                className="p-6 rounded-lg text-center border-2 hover:shadow-lg transition-all duration-300"
                style={{ borderColor: '#E8CAB0' }}
              >
                <CheckCircle className="w-10 h-10 mx-auto mb-3" style={{ color: '#9F5A3B' }} />
                <p className="text-base lg:text-lg" style={{ color: '#2C1810' }}>
                  {standard}
                </p>
              </div>
            ))}
          </div>
          <div className="text-center mt-12">
            <p className="text-lg lg:text-xl italic" style={{ color: '#7F371F' }}>
              Discipline allows creativity to shine.
            </p>
          </div>
        </div>
      </section>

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

      {/* Testimonials */}
      <section className="py-16 lg:py-24" style={{ backgroundColor: '#E7E1D5' }}>
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12 lg:mb-16">
            <Heart className="w-16 h-16 mx-auto mb-6" style={{ color: '#9F5A3B' }} />
            <h2 
              className="text-3xl lg:text-5xl mb-6"
              style={{ fontFamily: 'var(--font-headline)', color: '#7F371F' }}
            >
              Testimonials
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <div
                key={index}
                className="bg-white p-8 rounded-lg shadow-md hover:shadow-xl transition-all duration-300"
              >
                <div className="text-4xl mb-4" style={{ color: '#B87956' }}>
                  "
                </div>
                <p className="text-base lg:text-lg leading-relaxed italic text-gray-700 mb-4">
                  {testimonial}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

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
