import HeroCarousel from "../../components/Carousel/Carousel/HeroCarousel";
import Features from "../../components/Features";
import Product from "../Products/Product";

const Home = () => {
    return (
        <div>
            <HeroCarousel></HeroCarousel>
            <Features></Features>
            <Product></Product>
        </div>
    );
};

export default Home;