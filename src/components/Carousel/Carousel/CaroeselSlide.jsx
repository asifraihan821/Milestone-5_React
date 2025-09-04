import bgImg from '../../../assets/images/banner-image-bg.jpg';

const CaroeselSlide = ({title, subtitle, image}) => {
    return (
        <section className="w-full h-[650px] bg-cover bg-center flex justify-center items-center px-4 md:px-8" style={{backgroundImage: `url(${bgImg})`}}>
            <div className="max-w-6xl w-full flex flex-col md:flex-row items-center justify-between px-4 md:px-8">
                {/* left content  */}
            <div className="w-full md:w-1/2 md:text-left text-center mb-8 md:mb-0">
                <h1 className="text-4xl md:text-5xl font-bold text-gray-900">{title}</h1>
                <p className="text-gray-600 my-5">{subtitle}</p>
                <button className='btn btn-secondary px-6 py-3 rounded-full shadow-md'>Shop Product</button>
            </div>
                {/* right image  */}
            <div className="w-full md:w-1/2 flex justify-center">
                <img className="md:max-w-md mx-w-full drop-shadow-lg" src={image} alt=""/>
            </div>
            </div>
        </section>
    );
};

export default CaroeselSlide;