import React, { useEffect, useState } from 'react';
import apiClient from '../../services/api-client';
import ProductItem from '../Products/ProductItem';
import ProductList from './ProductList';
import Pagination from './Pagination';

const ShopPage = () => {
    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(false);
    const [totalpages, setTotalPages] = useState(0);
    const [currentPage, setCurrentPage] = useState(1);


    useEffect(() => {
        FetchProducts();
    }, [currentPage])

    /* const FetchProducts = () => {
        apiClient
        .get(`/products/?page=${currentPage}`)
        .then((res) => {
             setProducts(res.data.results)
             setTotalPages(Math.ceil(res.data.count / res.data.results.length));
        })
        .catch((error) => console.log(error)
        .finally(() => setLoading(false)))
    } */

    const FetchProducts = async () => {
        setLoading(true)
        try{
            const response = await apiClient.get(`/products/?page=${currentPage}`);
            const data = await response.data;

            setProducts(data.results);
            setTotalPages(Math.ceil(data.count / data.results.length))
        }catch (error) {
            console.log(error)
        }finally {
            setLoading(false)
        }
    };

    return (
        <div>
            <ProductList products={products} loading={loading}></ProductList>
            <Pagination totalpages={totalpages} handlePageChange={setCurrentPage} currentPage={currentPage}></Pagination>
        </div>
    );
};

export default ShopPage;