import Navbar from "../components/Navbar";
import HeroSection from "../components/HeroSection";
import LogoSlider from "../components/LogoSlider";
import WaveSection from "../components/WaveSection";
import WaveText from "../components/WaveText";
import ChaatSection from "../components/ChaatSection";
import SnackverseSection from "../components/SnackverseSection";
import ReviewsSection from "../components/ReviewsSection";
import Footer from "../components/Footer";


const Home = () => {
  return (
    <div>
    <Navbar />
    <HeroSection />
    <LogoSlider />
    <WaveSection />
    <WaveText />
    <ChaatSection />
    <SnackverseSection />
    <ReviewsSection/>
    <Footer/>
    </div>
  );
}
export default Home;