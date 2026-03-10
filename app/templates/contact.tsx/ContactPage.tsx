import { Mail, Phone, MapPin, Clock } from 'lucide-react';
import { useEffect, useState } from 'react';
import heroBg from "../../assets/hero-culinary.jpg";
import { useLocation } from 'react-router';
export function ContactPage() {
    const location = useLocation();

useEffect(() => {
  if (location.hash) {
    const el = document.querySelector(location.hash);
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  }
}, [location]);

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    eventType: '',
    eventDate: '',
    guestCount: '',
    message: '',
  });

  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Mock submission - in production this would send to a backend
    console.log('Form submitted:', formData);
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setFormData({
        name: '',
        email: '',
        phone: '',
        eventType: '',
        eventDate: '',
        guestCount: '',
        message: '',
      });
    }, 3000);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const eventTypes = [
    'Wedding',
    'Engagement',
    'Corporate Event',
    'Private Celebration',
    'Brand Launch',
    'Office Lunch',
    'Other',
  ];

  return (
    <div className="overflow-hidden">
      {/* Hero Section */}
            <section className="relative py-20 lg:py-32 bg-cover bg-center"
  style={{ backgroundImage: `url(${heroBg})` }}>
   {/* Overlay gradient */}
  <div className="absolute inset-0 bg-black/70"></div>
        <div className="container z-10 relative mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 
            className="text-4xl lg:text-6xl mb-6"
            style={{ fontFamily: 'var(--font-headline)', color: '#fff' }}
          >
            Get in Touch
          </h1>
          <div className="w-24 h-1 rounded-full mx-auto mb-6" style={{ backgroundColor: '#fff' }}></div>
          <p className="text-lg lg:text-xl max-w-3xl mx-auto text-[#fff] leading-relaxed">
            Let us curate your event with precision and understated elegance
          </p>
        </div>
      </section>

      {/* Contact Content */}
      <section className="py-16 lg:py-24 bg-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16">
            {/* Contact Information */}
            <div>
              <h2 
                className="text-3xl lg:text-4xl mb-8"
                style={{ fontFamily: 'var(--font-headline)', color: '#7F371F' }}
              >
                Contact Information
              </h2>
              <p className="text-base lg:text-lg text-gray-700 mb-8 leading-relaxed">
                Planning something beautiful? We'd love to hear about your event and discuss how we
                can create a memorable culinary experience for you and your guests.
              </p>

              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <div
                    className="flex-shrink-0 w-12 h-12 rounded-full flex items-center justify-center"
                    style={{ backgroundColor: '#E8CAB0' }}
                  >
                    <Mail size={20} style={{ color: '#7F371F' }} />
                  </div>
                  <div>
                    <h3 className="text-lg font-medium mb-1" style={{ color: '#2C1810' }}>
                      Email
                    </h3>
                    <a
                      href="mailto:info@petiteplatter.com"
                      className="text-base transition-colors"
                      style={{ color: '#9F5A3B' }}
                    >
                      info@petiteplatter.com
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div
                    className="flex-shrink-0 w-12 h-12 rounded-full flex items-center justify-center"
                    style={{ backgroundColor: '#E8CAB0' }}
                  >
                    <Phone size={20} style={{ color: '#7F371F' }} />
                  </div>
                  <div>
                    <h3 className="text-lg font-medium mb-1" style={{ color: '#2C1810' }}>
                      Phone
                    </h3>
                    <a
                      href="tel:+2341234567890"
                      className="text-base transition-colors"
                      style={{ color: '#9F5A3B' }}
                    >
                      +234 123 456 7890
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div
                    className="flex-shrink-0 w-12 h-12 rounded-full flex items-center justify-center"
                    style={{ backgroundColor: '#E8CAB0' }}
                  >
                    <MapPin size={20} style={{ color: '#7F371F' }} />
                  </div>
                  <div>
                    <h3 className="text-lg font-medium mb-1" style={{ color: '#2C1810' }}>
                      Location
                    </h3>
                    <p className="text-base text-gray-700">
                      Lagos, Nigeria
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div
                    className="flex-shrink-0 w-12 h-12 rounded-full flex items-center justify-center"
                    style={{ backgroundColor: '#E8CAB0' }}
                  >
                    <Clock size={20} style={{ color: '#7F371F' }} />
                  </div>
                  <div>
                    <h3 className="text-lg font-medium mb-1" style={{ color: '#2C1810' }}>
                      Business Hours
                    </h3>
                    <p className="text-base text-gray-700">
                      Monday - Saturday: 9:00 AM - 6:00 PM
                    </p>
                    <p className="text-base text-gray-700">
                      Sunday: By Appointment
                    </p>
                  </div>
                </div>
              </div>

              {/* Additional Info */}
              <div
                className="mt-8 p-6 rounded-lg"
                style={{ backgroundColor: '#E7E1D5' }}
              >
                <h3 className="text-lg font-medium mb-3" style={{ color: '#7F371F' }}>
                  Planning Timeline
                </h3>
                <p className="text-sm text-gray-700">
                  We recommend contacting us at least 4-6 weeks before your event to ensure
                  availability and allow time for menu curation and planning. For larger events or
                  peak seasons, earlier booking is advised.
                </p>
              </div>
            </div>

            {/* Contact Form */}
            <div>
              <div id="enquiry-form" className="bg-white border-2 rounded-lg p-6 lg:p-8 shadow-lg" style={{ borderColor: '#E8CAB0' }}>
                <h2 
                  className="text-2xl lg:text-3xl mb-6"
                  style={{ fontFamily: 'var(--font-headline)', color: '#7F371F' }}
                >
                  Enquiry Form
                </h2>

                {submitted ? (
                  <div
                    className="p-6 rounded-lg text-center"
                    style={{ backgroundColor: '#E8CAB0' }}
                  >
                    <div className="text-4xl mb-4">✓</div>
                    <h3 className="text-xl font-medium mb-2" style={{ color: '#7F371F' }}>
                      Thank You!
                    </h3>
                    <p className="text-gray-700">
                      We've received your enquiry and will get back to you within 24-48 hours.
                    </p>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-6">
                    <div>
                      <label htmlFor="name" className="block text-sm font-medium mb-2 text-gray-700">
                        Full Name *
                      </label>
                      <input
                        type="text"
                        id="name"
                        name="name"
                        required
                        value={formData.name}
                        onChange={handleChange}
                        className="w-full px-4 py-3 rounded-md border focus:outline-none focus:ring-2 transition-all"
                        style={{ borderColor: '#E8CAB0', backgroundColor: '#FDFCFA' }}
                      />
                    </div>

                    <div>
                      <label htmlFor="email" className="block text-sm font-medium mb-2 text-gray-700">
                        Email Address *
                      </label>
                      <input
                        type="email"
                        id="email"
                        name="email"
                        required
                        value={formData.email}
                        onChange={handleChange}
                        className="w-full px-4 py-3 rounded-md border focus:outline-none focus:ring-2 transition-all"
                        style={{ borderColor: '#E8CAB0', backgroundColor: '#FDFCFA' }}
                      />
                    </div>

                    <div>
                      <label htmlFor="phone" className="block text-sm font-medium mb-2 text-gray-700">
                        Phone Number *
                      </label>
                      <input
                        type="tel"
                        id="phone"
                        name="phone"
                        required
                        value={formData.phone}
                        onChange={handleChange}
                        className="w-full px-4 py-3 rounded-md border focus:outline-none focus:ring-2 transition-all"
                        style={{ borderColor: '#E8CAB0', backgroundColor: '#FDFCFA' }}
                      />
                    </div>

                    <div>
                      <label htmlFor="eventType" className="block text-sm font-medium mb-2 text-gray-700">
                        Event Type *
                      </label>
                      <select
                        id="eventType"
                        name="eventType"
                        required
                        value={formData.eventType}
                        onChange={handleChange}
                        className="w-full px-4 py-3 rounded-md border focus:outline-none focus:ring-2 transition-all"
                        style={{ borderColor: '#E8CAB0', backgroundColor: '#FDFCFA' }}
                      >
                        <option value="">Select event type</option>
                        {eventTypes.map((type) => (
                          <option key={type} value={type}>
                            {type}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label htmlFor="eventDate" className="block text-sm font-medium mb-2 text-gray-700">
                        Event Date *
                      </label>
                      <input
                        type="date"
                        id="eventDate"
                        name="eventDate"
                        required
                        value={formData.eventDate}
                        onChange={handleChange}
                        className="w-full px-4 py-3 rounded-md border focus:outline-none focus:ring-2 transition-all"
                        style={{ borderColor: '#E8CAB0', backgroundColor: '#FDFCFA' }}
                      />
                    </div>

                    <div>
                      <label htmlFor="guestCount" className="block text-sm font-medium mb-2 text-gray-700">
                        Expected Guest Count *
                      </label>
                      <input
                        type="number"
                        id="guestCount"
                        name="guestCount"
                        required
                        value={formData.guestCount}
                        onChange={handleChange}
                        placeholder="e.g., 50"
                        className="w-full px-4 py-3 rounded-md border focus:outline-none focus:ring-2 transition-all"
                        style={{ borderColor: '#E8CAB0', backgroundColor: '#FDFCFA' }}
                      />
                    </div>

                    <div>
                      <label htmlFor="message" className="block text-sm font-medium mb-2 text-gray-700">
                        Additional Details
                      </label>
                      <textarea
                        id="message"
                        name="message"
                        rows={4}
                        value={formData.message}
                        onChange={handleChange}
                        placeholder="Tell us more about your event, dietary requirements, or any special requests..."
                        className="w-full px-4 py-3 rounded-md border focus:outline-none focus:ring-2 transition-all resize-none"
                        style={{ borderColor: '#E8CAB0', backgroundColor: '#FDFCFA' }}
                      />
                    </div>

                    <button
                      type="submit"
                      className="w-full px-6 py-4 rounded-md text-white text-base lg:text-lg transition-all duration-200 hover:shadow-lg hover:scale-[1.02]"
                      style={{ backgroundColor: '#9F5A3B' }}
                    >
                      Submit Enquiry
                    </button>

                    <p className="text-xs text-gray-600 text-center">
                      We typically respond within 24-48 hours
                    </p>
                  </form>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Map/Additional CTA Section */}
      <section className="py-16 lg:py-24" style={{ backgroundColor: '#E7E1D5' }}>
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 
            className="text-3xl lg:text-4xl mb-6"
            style={{ fontFamily: 'var(--font-headline)', color: '#7F371F' }}
          >
            Let's Create Something Beautiful Together
          </h2>
          <p className="text-base lg:text-lg text-gray-700 max-w-2xl mx-auto mb-8">
            From intimate gatherings to grand celebrations, we're here to craft a culinary
            experience that exceeds your expectations.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <a
              href="mailto:info@petiteplatter.com"
              className="px-8 py-4 rounded-md text-white text-base lg:text-lg transition-all duration-200 hover:shadow-lg w-full sm:w-auto"
              style={{ backgroundColor: '#9F5A3B' }}
            >
              Email Us
            </a>
            <a
              href="tel:+2341234567890"
              className="px-8 py-4 rounded-md text-base lg:text-lg border-2 transition-all duration-200 hover:shadow-lg w-full sm:w-auto"
              style={{ borderColor: '#9F5A3B', color: '#9F5A3B' }}
            >
              Call Us
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
