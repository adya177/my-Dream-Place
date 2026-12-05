import { motion } from "framer-motion";
import { ArrowDownRight, ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";

const headline = ["Stays worth", "making time for."].map((line) => line.split(" "));
const wordVariants = {
  hidden: { opacity: 0, y: 26 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] } },
};

export default function Hero() {
  return (
    <section className="home-hero relative isolate overflow-hidden px-5 pb-14 pt-16 sm:px-8 sm:pb-20 sm:pt-24 lg:px-10 lg:pb-24 lg:pt-28">
      <div className="relative mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-[1.05fr_.95fr] lg:gap-16">
        <div className="relative z-10">
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.08, duration: 0.5 }}
            className="home-kicker"
          >
            Curated stays &amp; destination guides
          </motion.p>
          <h1 className="home-hero__title" aria-label="Stays worth making time for">
            {headline.map((words, lineIndex) => (
              <span className="home-hero__line" key={lineIndex}>
                {words.map((word, wordIndex) => (
                  <motion.span
                    key={word}
                    variants={wordVariants}
                    initial="hidden"
                    animate="show"
                    transition={{ delay: 0.14 + lineIndex * 0.16 + wordIndex * 0.08 }}
                    className={lineIndex === 1 ? "home-hero__gradient-word" : ""}
                  >
                    {word}{" "}
                  </motion.span>
                ))}
              </span>
            ))}
          </h1>
          <motion.p
            className="home-hero__copy"
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.48, duration: 0.55 }}
          >
            Handpicked boutique hotels, coastal retreats, and heritage properties across India and
            beyond—with transparent nightly rates.
          </motion.p>
          <motion.div
            className="home-hero__actions"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.62, duration: 0.5 }}
          >
            <Link to="/search" className="home-primary-cta">
              Explore stays <ArrowUpRight size={17} />
            </Link>
            <a href="#destinations" className="home-text-cta">
              Browse destinations <ArrowDownRight size={16} />
            </a>
          </motion.div>
        </div>

        <motion.div
          className="home-hero-art"
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.25, duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="home-hero-art__frame">
            <img
              src="https://images.unsplash.com/photo-1530789253388-582c481c54b0?auto=format&fit=crop&w=1500&q=90"
              alt="A sunlit infinity pool overlooking hills in Ubud, Bali"
              fetchPriority="high"
            />
            <div className="home-hero-art__veil" />
            <div className="home-hero-art__caption">
              <span className="home-hero-art__label">FEATURED RETREAT</span>
              <strong>Ubud, Indonesia</strong>
              <span>Hillside villas and calm mornings <i>·</i> From ₹8,400 / night</span>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
