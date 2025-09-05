import { useEffect, useState } from 'react';
import axios from 'axios';
import ProductItem from './ProductItem';
import { Navigation } from 'swiper/modules';
import { SwiperSlide, Swiper } from 'swiper/react';

import 'swiper/css';
import 'swiper/css/navigation';

const Product = () => {
    const [products, setProducts] = useState([]);
    useEffect(() => {
        axios.get("http://127.0.0.1:8000/api/v1/products/")         //direct local host theke data newa hocche]
        .then((res) => setProducts(res.data.results));
    }, []);
    return (
        <section className='mx-auto py-16 bg-gray-50'>
            <div className='flex justify-between items-center px-4 md:px-8'>
                <h2 className='text-3xl md:text-4xl font-bold'>Trending products</h2>
                <a href="#" className='btn btn-secondary px-6 py-6 rounded-full text-lg'> ViewAll</a>
            </div>
            {/* product slider */}
            <Swiper modules={[Navigation]} spaceBetween={10} slidesPerView={1}
        breakpoints={{
            640:{slidesPerView:2},
            1024:{slidesPerView:3}
        }}
        navigation
        className='mt-4 px-4 container'>
            {products.map((product) => (
                <SwiperSlide key={product.id} className='flex justify-center'>
                    <ProductItem key={product.id} product={product}></ProductItem>
                </SwiperSlide>
            ))}
        </Swiper>
        </section>
    );
};

export default Product;