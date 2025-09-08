import { useEffect, useState } from "react"
import apiClient from "../services/api-client";

const useFetchProducts = (currentPage) => {
    const [loading, setLoading] = useState(false);
    const [totalpages, setTotalPages] = useState(0);
    const [products, setProducts] = useState([]);

    useEffect(() => {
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
    FetchProducts();
    }, [currentPage])

    return {products, loading, totalpages}; 
};

export default useFetchProducts;