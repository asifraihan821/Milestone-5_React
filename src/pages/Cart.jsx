
import { Suspense, useEffect, useState } from 'react';
import useCartContext from '../Hooks/useCartContext';
import CartItemList from '../components/Cart/CartItemList';

const Cart = () => {
    const {cart, loading , createOrGetCart, UpdateCartItemQuantity, deleteCartItems} = useCartContext()

    const [localCart, setLocalCart] = useState(cart || {items: [] });

    useEffect(() => {
        if(!cart && !loading) createOrGetCart()

    }, [cart,loading, createOrGetCart]);

    useEffect(() => {
        setLocalCart(cart)
    }, [cart]);

    const handleUpdateQuantity = async (itemId, newQuantity) => {
        const pervLocalCartCopy = localCart;  //store a copy of localCart;
        setLocalCart((pervLocalCart) => (
            {...pervLocalCart,items: pervLocalCart.items.map((item) => item.id === itemId ? {...item, quantity:newQuantity} : item),
        }));
        try{
            await UpdateCartItemQuantity(itemId, newQuantity)
        }catch(error) {
            console.log(error);
            setLocalCart(pervLocalCartCopy); //rollback to previous state if api fails
        }
    };

    const handleRemoveItem = async (itemId) => {
        setLocalCart((pervLocalCart) => (
            {...pervLocalCart, items:pervLocalCart.items.filter((item) => item.id != itemId),
            }
        ));
        try{
            await deleteCartItems(itemId);
        }catch(error) {
            console.log(error);
        }
    }

    if (loading) return <p>Loading...</p>
    if(!localCart || !localCart.items) return <p>no cart found</p>
    return (
        <div className='flex justify-between'>
           <div>
                <Suspense fallback={<p>Loading...</p>}>
                    <CartItemList items={localCart.items} handleUpdateQuantity={handleUpdateQuantity} handleRemoveItem={handleRemoveItem}></CartItemList>
                </Suspense>
           </div>
           <div>

           </div>
        </div>
    );
};

export default Cart;