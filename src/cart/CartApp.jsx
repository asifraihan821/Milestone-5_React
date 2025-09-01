import React from 'react';
import { useForm } from 'react-hook-form';

const CartApp = () => {

    const {register, handleSubmit} = useForm();
    
    const addItem = (data) => {
        console.log(data);
    }
    return (
        <div className='w-2/3 mx-auto bg-gray-100 rounded-lg p-6 shadow-md'>
            <form onSubmit={handleSubmit(addItem)}>
                <input
                {...register('name', {required:true})}
                className='mb-5 block w-full px-3 py-2 rounded border' type="text" placeholder='Item Name' 
                />
                <input
                {...register('price', {required:true})}
                className='mb-5 block w-full px-3 py-2 rounded border' type="number" placeholder='Item Price' 
                />

                <button className='mb-5 w-full bg-blue-500 rounded px-3 py-2'>Add item</button>
            </form>
        </div>
    );
};

export default CartApp;