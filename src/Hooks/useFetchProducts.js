import { useEffect, useState } from "react"
import apiClient from "../services/api-client";

const useFetchProducts = (currentPage, priceRange,selectedCategory,searchQuery,sortOrder) => {
    const [loading, setLoading] = useState(false);
    const [totalpages, setTotalPages] = useState(0);
    const [products, setProducts] = useState([]);

    useEffect(() => {
        const FetchProducts = async () => {
        setLoading(true);
        const url = `/products/?price_gt=${priceRange[0]}&price_lt=${priceRange[1]}&page=${currentPage}&category_id=${selectedCategory}&search=${searchQuery}&ordering=${sortOrder}`
        try{
            const response = await apiClient.get(url);
            const data = await response.data;

            setProducts(data.results);
            setTotalPages(Math.ceil(data.count / data.results.length))
        }catch (error) {
            console.log(error)
        }finally {
            setLoading(false)
        }
    };
    FetchProducts();
    }, [currentPage, priceRange, selectedCategory, searchQuery, sortOrder])

    return {products, loading, totalpages}; 
};

export default useFetchProducts;