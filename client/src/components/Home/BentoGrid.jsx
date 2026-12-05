import { motion } from "framer-motion";
import { ArrowUpRight, Compass } from "lucide-react";
import { Link } from "react-router-dom";
import { indianStates } from "../../data/indianStates";

const places = [
  { city: "Kyoto", country: "Japan", note: "Temples, gardens, and quiet lanes", tag: "CULTURE", image: "photo-1493976040374-85c8e12f0c0e", shape: "large" },
  { city: "Bali", country: "Indonesia", note: "Hillside villas and tropical calm", tag: "ISLAND", image: "photo-1530789253388-582c481c54b0", shape: "wide" },
  { city: "Goa", country: "India", note: "Sunlit beaches and heritage quarters", tag: "COAST", image: "photo-1512343879784-a960bf40e7f2", shape: "small" },
  { city: "Paris", country: "France", note: "Neighbourhood cafés and river walks", tag: "CITY", image: "photo-1502602898657-3e91760cbb34", shape: "small" },
  { city: "Santorini", country: "Greece", note: "Cliffside terraces over the Aegean", tag: "MEDITERRANEAN", image: "photo-1533105079780-92b9be482077", shape: "wide" },
];
const imageUrl = (id) => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=1200&q=85`;
const gridVariants = { hidden: {}, show: { transition: { staggerChildren: 0.08 } } };
const cardVariants = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] } },
};

export default function BentoGrid() {
  return (
    <section id="destinations" className="home-destinations px-5 py-20 sm:px-8 sm:py-28 lg:px-10">
      <div className="mx-auto max-w-7xl">
        <div className="home-section-heading">
          <div>
            <span className="home-section-kicker">
              <Compass size={14} /> FEATURED DESTINATIONS
            </span>
            <h2>Places to stay, <em>near and far.</em></h2>
            <p>Explore coastal escapes, historic cities, and quiet retreats.</p>
          </div>
          <Link to="/discover" className="home-view-link">
            All destinations <ArrowUpRight size={16} />
          </Link>
        </div>

        <motion.div
          className="home-bento-grid"
          variants={gridVariants}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.12 }}
        >
          {places.map((place) => (
            <motion.div
              key={place.city}
              variants={cardVariants}
              className={`home-bento-card home-bento-card--${place.shape}`}
              whileHover={{ y: -4, transition: { duration: 0.25 } }}
            >
              <Link
                to={`/search?city=${encodeURIComponent(place.city)}`}
                aria-label={`Find stays in ${place.city}, ${place.country}`}
              >
                <img src={imageUrl(place.image)} alt={`${place.city}, ${place.country}`} loading="lazy" />
                <span className="home-bento-card__shade" />
                <span className="home-bento-card__tag">{place.tag}</span>
                <span className="home-bento-card__arrow"><ArrowUpRight size={16} /></span>
                <span className="home-bento-card__copy">
                  <small>{place.country}</small>
                  <strong>{place.city}</strong>
                  <span>{place.note}</span>
                </span>
              </Link>
            </motion.div>
          ))}
        </motion.div>

        <div className="home-india-states">
          <div>
            <span className="home-section-kicker">ACROSS INDIA</span>
            <h3>Browse stays by state</h3>
            <p>Select a state to view available hotels and resorts.</p>
          </div>
          <div className="home-india-states__chips">
            {indianStates.map((state) => (
              <Link key={state} to={`/search?state=${encodeURIComponent(state)}`}>
                {state}
              </Link>
            ))}
          </div>
        </div>

        <div className="home-after-grid">
          <span>Looking for a specific city, amenity, or nightly budget?</span>
          <Link to="/search">
            Open full stay search <ArrowUpRight size={16} />
          </Link>
        </div>
      </div>
    </section>
  );
}
