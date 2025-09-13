import React from 'react';
import ProductImageGallery from '../components/ProductDetails/ProductImageGallery';

const ProductDetail = () => {
    const product = {
         "id": 41,
            "name": "jinny",
            "description": "nothing",
            "price": 154.0,
            "stock": 56,
            "category": 4,
            "price_with_tax": 169.4,
            "images": [
                {
                    "id": 1,
                    "image": "https://res.cloudinary.com/dminxgbav/image/upload/v1757738916/cpgppcnuo1hxzdmxth58.jpg"
                },
                {
                    "id": 5,
                    "image": "https://res.cloudinary.com/dminxgbav/image/upload/v1757741100/xztsnxcebphcwovjraz7.webp"
                }
            ]
    }
    return (
        <div>
            <ProductImageGallery images={product.images} productName={product.name}/>
        </div>
    );
};

export default ProductDetail;