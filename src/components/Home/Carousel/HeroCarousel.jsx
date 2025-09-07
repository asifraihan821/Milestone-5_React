
// Import Swiper React components
import { Swiper, SwiperSlide } from 'swiper/react';

// Import Swiper styles
import 'swiper/css';
import 'swiper/css/pagination';
import 'swiper/css/navigation';



// import required modules
import { Autoplay, Pagination, Navigation } from 'swiper/modules';
import CaroeselSlide from '../../Home/Carousel/CaroeselSlide';
import book from '../../../assets/images/book.png';
import fashion from '../../../assets/images/fashion.png';
import technology from '../../../assets/images/technology.png';

const HeroCarousel = () => {
  const slides = [
    {
      title: 'This fine print book collection',
      subtitle: "Discount available grab it now!",
      image : book,
    },
    {
      title: 'Exclusive fashion collections',
      subtitle: "A specialists lael creating luxury exxentials!",
      image : fashion,
    },
    {
      title: 'Your Digital world, Connected .',
      subtitle: "Explore a range of devices for seamless living !",
      image : technology,
    },
  ]
  return (
    <>
      <Swiper
        autoplay={{
          delay: 3000,
          disableOnInteraction: false,
        }}
        pagination={{
          clickable: true,
        }}
        navigation={true}
        modules={[Autoplay, Pagination, Navigation]}
        className="mySwiper"
      >
        {slides.map((slide, index) => (
          <SwiperSlide key={index}>
              <CaroeselSlide 
              title={slide.title} subtitle={slide.subtitle} image={slide.image}></CaroeselSlide>
        </SwiperSlide>
        ))}
      </Swiper>
    </>
  );
}


export default HeroCarousel;