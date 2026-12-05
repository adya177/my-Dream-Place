import Hero from "../components/Home/Hero";
import GlassSearch from "../components/Home/GlassSearch";
import BentoGrid from "../components/Home/BentoGrid";
import SunsetBackdrop from "../components/Home/SunsetBackdrop";
import "../components/Home/home.css";

const HomePage = () => {
  return (
    <main className="home-page">
      <SunsetBackdrop />
      <Hero />
      <GlassSearch />
      <BentoGrid />
    </main>
  );
};

export default HomePage;
