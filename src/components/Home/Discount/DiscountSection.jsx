import bgImg from '../../../assets/images/banner-image-bg.jpg';
import bannerImg from '../../../assets/images/banner-image3.png'
import DiscountTimer from './DiscountTimer';

const DiscountSection = () => {
    return (
        <section className="w-full h-[600px] bg-cover bg-center flex justify-center items-center px-4 md:px-8" style={{backgroundImage: `url(${bgImg})`}}>
            <div className="container w-full flex flex-col md:flex-row items-center justify-between px-4">
                {/* left image  */}
            <div className="max-w-md md:w-1/2 flex justify-center">
                <img className="w-2/3 md:w-full" src={bannerImg} alt=""/>
            </div>

                {/* right content  */}
            <div className="w-full md:w-1/2 md:text-left text-center mb-8 md:mb-0">
                <h1 className="text-4xl md:text-5xl font-bold text-gray-900">30% Discount on All Items. Hurry Up!!!</h1>
                {/* Countdown Timer  */}
                <div className='flex justify-center md:justify-start space-x-8 text-2xl font-semibold my-6'>
                    <DiscountTimer></DiscountTimer>
                </div>
                <p className="text-gray-600 my-5"></p>
                <button className='btn btn-secondary px-6 py-3 rounded-full shadow-md'>Shop Collection</button>
            </div>
            
            </div>
        </section>
    );
};

export default DiscountSection;