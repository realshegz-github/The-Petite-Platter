import { Link } from "react-router";
import { motion, type Variants } from "framer-motion";
import heroBg from "../../assets/homepage.jpg";

const container: Variants = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.25,
      delayChildren: 0.3,
    },
  },
};

const fadeUp: Variants = {
  hidden: {
    opacity: 0,
    y: 40,
  },
  show: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.9,
      ease: [0.25, 0.46, 0.45, 0.94],
    },
  },
};

const HeroBanner = () => {
  return (
    <section
      className="relative min-h-screen text-white flex items-center justify-center overflow-hidden pt-32 pb-16 bg-cover bg-center"
      style={{ backgroundImage: `url(${heroBg})` }}
    >
      {/* Dark overlay */}
      <div className="absolute inset-0 bg-black/70"></div>

      {/* Hero Content */}
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
        <motion.div
          variants={container}
          initial="hidden"
          animate="show"
          className="max-w-4xl mx-auto space-y-8"
        >
          {/* Heading */}
          <motion.h1
            variants={fadeUp}
            className="text-5xl sm:text-6xl lg:text-7xl"
            style={{
              fontFamily: "var(--font-headline)",
              color: "#9F5A3B",
              lineHeight: "1.1",
              textShadow: "0 2px 24px rgba(0,0,0,0.45)",
            }}
          >
            Welcome to <br /> The Petite Platter
          </motion.h1>

          {/* Description */}
          <motion.p
            variants={fadeUp}
            className="text-lg sm:text-xl lg:text-2xl max-w-3xl mx-auto leading-relaxed"
            style={{ textShadow: "0 1px 12px rgba(0,0,0,0.5)" }}
          >
            Creating refined small bites and thoughtfully composed dishes for
            beautifully considered events
          </motion.p>

          {/* Buttons */}
          <motion.div
            variants={fadeUp}
            className="flex flex-col sm:flex-row gap-4 justify-center items-center pt-2"
          >
            <Link
              to="/menu"
              className="w-full max-w-xs sm:w-56 text-center px-8 py-4 rounded-md border border-transparent text-white text-base lg:text-lg transition-all duration-300 hover:shadow-xl hover:scale-105"
              style={{ backgroundColor: "#9F5A3B" }}
            >
              View Our Menu
            </Link>

            <Link
              to="/contact"
              className="w-full max-w-xs sm:w-56 text-center bg-white/20 hover:bg-white/30 px-8 py-4 rounded-md text-white text-base lg:text-lg transition-all duration-300 hover:shadow-xl hover:scale-105 backdrop-blur-sm border border-white/30"
            >
              Enquire Now
            </Link>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default HeroBanner