import { Mail, Phone, MapPin, Clock } from 'lucide-react';
import { useEffect, useState } from 'react';
import heroBg from "../../assets/hero-culinary.jpg";
import { useLocation } from 'react-router';
import { motion, MotionConfig } from 'framer-motion';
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
    message: '',
  });

  const labelClass = 'block text-sm font-medium mb-1.5 text-gray-700';
  const fieldBase =
    'w-full px-4 py-2 text-sm lg:text-base rounded-md border focus:outline-none focus:ring-2 transition-all';
  const inputClass = `${fieldBase} h-11`;
  const inputStyle = { borderColor: '#E8CAB0', backgroundColor: '#FDFCFA' };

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

  const contactItems = [
    { icon: Mail, title: 'Email', lines: ['info@petiteplatter.com'], href: 'mailto:info@petiteplatter.com' },
    { icon: Phone, title: 'Phone', lines: ['0903 649 4557'], href: 'tel:+2349036494557' },
    { icon: MapPin, title: 'Location', lines: ['123 Gourmet Lane, Culinary City, Lagos, Nigeria'] },
    {
      icon: Clock,
      title: 'Business Hours',
      lines: ['Mon – Sat: 9:00 AM – 6:00 PM', 'Sunday: Closed'],
    },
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
              <p className="text-base lg:text-lg text-gray-700 mb-5 leading-relaxed">
                Planning something beautiful? We'd love to hear about your event and discuss how we
                can create a memorable culinary experience for you and your guests.
              </p>
        {/* Additional Info */}
              <div
                className="mb-12 p-6 rounded-lg"
                style={{ backgroundColor: '#E7E1D5' }}
              >
                <h3 className="text-lg font-medium mb-3" style={{ color: '#7F371F' }}>
                  Planning Timeline
                </h3>
                <p className="text-sm text-gray-700">
                  Planning time: for large events or peak season, we recommend contacting us at
                  least 2-4 weeks before your event.
                </p>
              </div>
              <MotionConfig reducedMotion="user">
                <motion.ul
                  className="grid grid-cols-1 sm:grid-cols-2 gap-4"
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true, amount: 0.3 }}
                  variants={{ visible: { transition: { staggerChildren: 0.1 } } }}
                >
                  {contactItems.map((item) => {
                    const Icon = item.icon;
                    const body = (
                      <>
                        <div
                          className="flex-shrink-0 w-11 h-11 rounded-full flex items-center justify-center bg-[#E8CAB0] transition-colors duration-300 group-hover:bg-[#9F5A3B]"
                        >
                          <Icon
                            size={19}
                            className="transition-colors duration-300 text-[#7F371F] group-hover:text-white"
                          />
                        </div>
                        <div className="min-w-0">
                          <h3 className="text-base font-medium mb-0.5" style={{ color: '#2C1810' }}>
                            {item.title}
                          </h3>
                          {item.lines.map((line) => (
                            <p
                              key={line}
                              className="text-sm lg:text-base break-words"
                              style={{ color: item.href ? '#9F5A3B' : '#4B5563' }}
                            >
                              {line}
                            </p>
                          ))}
                        </div>
                      </>
                    );
                    const cardClass =
                      'group h-full flex items-start gap-4 p-5 rounded-xl border bg-white transition-all duration-300 hover:-translate-y-1 hover:shadow-lg';
                    return (
                      <motion.li
                        key={item.title}
                        variants={{
                          hidden: { opacity: 0, y: 20 },
                          visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] } },
                        }}
                      >
                        {item.href ? (
                          <a href={item.href} className={cardClass} style={{ borderColor: '#E8CAB0' }}>
                            {body}
                          </a>
                        ) : (
                          <div className={cardClass} style={{ borderColor: '#E8CAB0' }}>
                            {body}
                          </div>
                        )}
                      </motion.li>
                    );
                  })}
                </motion.ul>
              </MotionConfig>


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
                  <form onSubmit={handleSubmit} className="space-y-5">
                    <div>
                      <label htmlFor="name" className={labelClass}>
                        Full Name *
                      </label>
                      <input
                        type="text"
                        id="name"
                        name="name"
                        required
                        autoComplete="name"
                        value={formData.name}
                        onChange={handleChange}
                        className={inputClass}
                        style={inputStyle}
                      />
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 sm:gap-4">
                      <div>
                        <label htmlFor="email" className={labelClass}>
                          Email Address *
                        </label>
                        <input
                          type="email"
                          id="email"
                          name="email"
                          required
                          autoComplete="email"
                          value={formData.email}
                          onChange={handleChange}
                          className={inputClass}
                          style={inputStyle}
                        />
                      </div>
                      <div>
                        <label htmlFor="phone" className={labelClass}>
                          Phone Number *
                        </label>
                        <input
                          type="tel"
                          id="phone"
                          name="phone"
                          required
                          autoComplete="tel"
                          value={formData.phone}
                          onChange={handleChange}
                          className={inputClass}
                          style={inputStyle}
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 sm:gap-4">
                      <div>
                        <label htmlFor="eventType" className={labelClass}>
                          Event Type <span className="font-normal text-gray-500">(optional)</span>
                        </label>
                        <select
                          id="eventType"
                          name="eventType"
                          value={formData.eventType}
                          onChange={handleChange}
                          className={inputClass}
                          style={inputStyle}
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
                        <label htmlFor="eventDate" className={labelClass}>
                          Event Date <span className="font-normal text-gray-500">(optional)</span>
                        </label>
                        <input
                          type="date"
                          id="eventDate"
                          name="eventDate"
                          value={formData.eventDate}
                          onChange={handleChange}
                          className={inputClass}
                          style={inputStyle}
                        />
                      </div>
                    </div>

                    <div>
                      <label htmlFor="message" className={labelClass}>
                        Additional Details
                      </label>
                      <textarea
                        id="message"
                        name="message"
                        rows={4}
                        value={formData.message}
                        onChange={handleChange}
                        placeholder="Tell us more about your event, dietary requirements, or any special requests..."
                        className={`${fieldBase} resize-none`}
                        style={inputStyle}
                      />
                    </div>

                    <button
                      type="submit"
                      className="w-full px-6 py-3 rounded-md text-white text-base lg:text-lg transition-all duration-200 hover:shadow-lg hover:scale-[1.02]"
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
              href="tel:+2349036494557"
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
