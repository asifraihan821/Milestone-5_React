import HeroCarousel from "../../components/Carousel/Carousel/HeroCarousel";
import DiscountSection from "../../components/Discount/DiscountSection";
import Features from "../../components/Features";
import Product from "../../components/Products/Product";

const Home = () => {
    return (
        <div>
            <HeroCarousel></HeroCarousel>
            <Features></Features>
            <Product></Product>
            <DiscountSection></DiscountSection>
        </div>
    );
};

export default Home;