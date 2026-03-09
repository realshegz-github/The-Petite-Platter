import { Link } from 'react-router';
import { ChefHat, Sparkles, Users, Award } from 'lucide-react';
import { ImageWithFallback } from '~/components/fig/ImageWithFallback';
import heroBg from "../../assets/hero-culinary.jpg";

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
    'Precision in execution',
    'Refined creativity',
    'Thoughtful collaboration',
    'Consistency without compromise',
  ];

  return (
    <div className="overflow-hidden">
      {/* Hero Section */}
      <section
  className="relative min-h-screen text-white flex items-center justify-center overflow-hidden pt-32 pb-16 bg-cover bg-center"
  style={{ backgroundImage: `url(${heroBg})` }}
>
  {/* Overlay gradient */}
  <div className="absolute inset-0 bg-black/70"></div>

  <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
    <div className="max-w-4xl mx-auto space-y-6 lg:space-y-8">
      <h1
        className="text-4xl sm:text-5xl lg:text-7xl mb-4 lg:mb-6"
        style={{
          fontFamily: "var(--font-headline)",
          color: "#9F5A3B",
          lineHeight: "1.1",
        }}
      >
        Welcome to<br />Petite Platter®
      </h1>

      <p
        className="text-lg sm:text-xl lg:text-2xl max-w-3xl mx-auto leading-relaxed"
        // style={{ color: "#6B5B51" }}
      >
        Creating refined small bites and thoughtfully composed dishes for
        beautifully considered events
      </p>

      <div className="flex flex-col sm:flex-row gap-4 justify-center items-center pt-2">
        <Link
          to="/menu"
          className="px-8 py-4 rounded-md text-white text-base lg:text-lg transition-all duration-200 hover:shadow-xl hover:scale-105 w-full sm:w-auto"
          style={{ backgroundColor: "#9F5A3B" }}
        >
          View Our Menu
        </Link>

        <Link
          to="/contact"
          className="inline-block bg-white/20 hover:bg-white/30 px-8 py-4 rounded-md text-white text-base lg:text-lg transition-all duration-200 hover:shadow-xl hover:scale-105 rounded-lg backdrop-blur-sm transition-colors border border-white/30"
          // style={{ borderColor: "#9F5A3B", color: "#9F5A3B" }}
        >
          Enquire Now
        </Link>
      </div>
    </div>
  </div>
</section>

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
                src="https://images.unsplash.com/photo-1769955817432-641929f613f0?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjdWxpbmFyeSUyMGNoZWYlMjBjb29raW5nJTIwa2l0Y2hlbiUyMHByb2Zlc3Npb25hbHxlbnwxfHx8fDE3NzI4MDI4ODV8MA&ixlib=rb-4.1.0&q=80&w=1080"
                alt="Professional culinary preparation"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-16 lg:py-24" style={{ backgroundColor: '#E7E1D5' }}>
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-12 lg:mb-16">
            <h2 
              className="text-3xl lg:text-5xl mb-6"
              style={{ fontFamily: 'var(--font-headline)', color: '#7F371F' }}
            >
              Our Commitment to Excellence
            </h2>
            <p className="text-base lg:text-lg text-gray-700 leading-relaxed">
              Excellence, for us, is in the detail. From ingredient selection to final plating,
              every step is measured, refined, and intentional.
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
            {values.map((value, index) => (
              <div
                key={index}
                className="bg-white p-6 lg:p-8 rounded-lg shadow-md hover:shadow-xl transition-all duration-300 text-center"
              >
                <div
                  className="w-12 h-12 rounded-full mx-auto mb-4 flex items-center justify-center"
                  style={{ backgroundColor: '#E8CAB0' }}
                >
                  <span className="text-xl" style={{ color: '#7F371F' }}>
                    ✦
                  </span>
                </div>
                <p className="text-base lg:text-lg font-medium" style={{ color: '#2C1810' }}>
                  {value}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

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
                image: 'https://images.unsplash.com/photo-1760594308930-06b631dd916b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmaW5lJTIwZGluaW5nJTIwc21hbGwlMjBwbGF0ZXMlMjBlbGVnYW50JTIwZm9vZHxlbnwxfHx8fDE3NzI4MDI4ODV8MA&ixlib=rb-4.1.0&q=80&w=1080',
                description: 'Elevated small bites crafted with precision',
              },
              {
                title: 'Small Plates',
                image: 'https://images.unsplash.com/photo-1712318457454-2085a9150cd1?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwYXN0YSUyMGxpbmd1aW5lJTIwZm9vZCUyMHBob3RvZ3JhcGh5fGVufDF8fHx8MTc3MjgwMjg4N3ww&ixlib=rb-4.1.0&q=80&w=1080',
                description: 'Thoughtfully composed dishes',
              },
              {
                title: 'Desserts',
                image: 'https://images.unsplash.com/photo-1588007327841-9ccff3ef0288?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkZXNzZXJ0JTIwdGFydCUyMHBhc3RyeSUyMGVsZWdhbnR8ZW58MXx8fHwxNzcyODAyODg4fDA&ixlib=rb-4.1.0&q=80&w=1080',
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
