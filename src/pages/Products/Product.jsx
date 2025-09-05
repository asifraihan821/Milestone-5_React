import { useEffect, useState } from 'react';
import axios from 'axios';
import ProductItem from './ProductItem';
import { Navigation } from 'swiper/modules';
import { SwiperSlide, Swiper } from 'swiper/react';

import 'swiper/css';
import 'swiper/css/navigation';
import ErrorAlert from '../../components/ErrorAlert';
import apiClient from '../../services/api-client';

const Product = () => {
    const [products, setProducts] = useState([]);
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState('');

    useEffect(() => {
        setIsLoading(true);
        apiClient
        .get("/products/")         //direct local host theke data newa hocche]
        .then((res) => setProducts(res.data.results))
        .catch((err) => setError(err.message))
        .finally(() => setIsLoading(false))
    }, []);
    return (
        <section className='mx-auto py-16 bg-gray-50'>
            <div className='flex justify-between items-center px-4 md:px-8 mb-4'>
                <h2 className='text-3xl md:text-4xl font-bold'>Trending products</h2>
                <a href="#" className='btn btn-secondary px-6 py-6 rounded-full text-lg'> ViewAll</a>
            </div>
            {/* spinner */}
            {isLoading &&
            (<div className='flex justify-center items-center py-10'>
                <span className="loading loading-spinner text-secondary loading-xl text-center"></span>
            </div>)
            }

            {error && <ErrorAlert error={error}></ErrorAlert>}

            {/* product slider */}
            {!isLoading && !error && products.length > 0 &&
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
            }
            {!isLoading && !error  && products.length ===0 && (
                <p className='text-center text-gray-500  mt-6'>No products available</p>
            )}
        </section>
    );
};

export default Product;