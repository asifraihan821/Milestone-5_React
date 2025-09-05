import { useEffect } from 'react';
import axios from 'axios';

const Product = () => {
    useEffect(() => {
        axios.get("http://127.0.0.1:8000/api/v1/products/")         //direct local host theke data newa hocche]
        .then((res) => console.log(res.data));
    }, []);
    return (
        <div>
        </div>
    );
};

export default Product;