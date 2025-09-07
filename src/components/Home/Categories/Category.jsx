import React, { useEffect, useState } from 'react';
import apiClient from '../../../services/api-client';
import CategoryItems from './CategoryItems';
const Category = () => {
    const [categories, setCategories] = useState([])

    useEffect(() => {
        apiClient.get('/categories').then((res) => setCategories(res.data))
    }, [])
    return (
        <section className='py-12 px-4 max-w-7xl mx-auto'>
            {/* category heading  */}
            <div className='flex justify-between items-center mb-5'>
                <h2 className='text-3xl font-bold'>Browse Categories</h2>
                <a href="#" className='btn btn-secondary px-6 py-6 rounded-full text-lg'> ViewAll</a>
            </div>

            {/* category Grid  */}
           <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6'>
                {
                    categories.map((category, index) => (
                    <CategoryItems key={category.id} index={index} category={category}></CategoryItems>
                    ))
                }
           </div>
        </section>
    );
};

export default Category;