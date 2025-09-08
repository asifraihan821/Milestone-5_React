import React, { useState } from 'react';

import ProductList from './ProductList';
import Pagination from './Pagination';
import useFetchProducts from '../../Hooks/useFetchProducts';
import FilterSection from './FilterSection';
import useFetchCategories from '../../Hooks/useFetchCategory';

const ShopPage = () => {
    const [currentPage, setCurrentPage] = useState(1);
    const [priceRange, setPriceRange] = useState([0, 1000]);
    const [selectedCategory, setSelectedCategory] = useState("");
    const [searchQuery, setSearchQuery] = useState("");
    const [sortOrder, setSortOrder] = useState("");

    const {products, loading, totalpages} = useFetchProducts(currentPage, priceRange, selectedCategory,searchQuery, sortOrder);


    const categories = useFetchCategories();

    const handlePriceChange = (index, value) => {
        setPriceRange((prev) => {
            const newRange = [...prev];
            newRange[index] = value;
            return newRange;
        })
        setCurrentPage(1);
    }

    return (
        <div className='max-w-7xl mx-auto px-4 py-8'>
            <h1 className='text-3xl font-bold mb-8'>Shop Our Products</h1>
            <FilterSection 
            priceRange={priceRange} 
            handlePriceChange={handlePriceChange} categories={categories} 
            selectedCategory={selectedCategory} handleCategoryChange={setSelectedCategory} searchQuery={searchQuery} 
            handleSearchQuery={setSearchQuery} sortOrder={sortOrder}
            handleSorting={setSortOrder}></FilterSection>
            <ProductList 
            products={products} 
            loading={loading}></ProductList>
            <Pagination totalpages={totalpages} handlePageChange={setCurrentPage} currentPage={currentPage}></Pagination>
        </div>
    );
};

export default ShopPage;