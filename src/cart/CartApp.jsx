import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { Trash2 } from 'lucide-react';


const CartApp = () => {

    const {register, handleSubmit} = useForm();
    const [cart, setCart] = useState([]);
    
    const addItem = (data) => {
        // adding item 
        const existingItem = cart.find((item) => item.name === data.name);

        if (existingItem) {
            setCart(cart.map((item) => item.name === data.name ? {...item, quantity: item.quantity + 1} : item))
        }
        else {
            setCart([...cart, {name:data.name, price: parseFloat(data.price), quantity: 1}]);
        }
    }

    return (
        <div className='w-2/3 mx-auto bg-gray-100 rounded-lg p-6 shadow-md'>
            {/* Add cart items  */}

            <form onSubmit={handleSubmit(addItem)}>
                <input
                {...register('name', {required:true})}
                className='mb-5 block w-full px-3 py-2 rounded border' type="text" placeholder='Item Name' 
                />
                <input
                {...register('price', {required:true})}
                className='mb-5 block w-full px-3 py-2 rounded border' type="number" placeholder='Item Price' 
                />

                <button className='mb-5 w-full bg-blue-500 rounded px-3 py-2 text-white'>Add item</button>
            </form>
            {/* show list items  */}
            {cart.length > 0? (
                <div>
                {cart.map((item) => (
                    <div key={item.name} className='flex justify-between item-center bg-white rounded-md mb-5 px-3 py-2'>
                        <p>{item.name}</p>
                        <p>{(item.price * item.quantity).toFixed(2)}</p>

                        <div className='flex bg-red-100 py-1 px-4 rounded-2xl'>
                            <button className='bg-red-400 px-3 rounded'>-</button>
                            <span className='px-3'>{item.quantity}</span>
                            <button className='bg-green-400 px-3 rounded'>+</button>
                        </div>

                        <button><Trash2 /></button>
                    </div>
                )
                )}

                {/*Total price */}
                <div className='font-bold text-lg '>
                    Total Price : 100
                </div>
            </div>
            ) : (
                <p>No Cart items</p>
            )}
             
        </div>
    );
};

export default CartApp;