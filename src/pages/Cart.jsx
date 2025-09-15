
import { useEffect } from 'react';
import useCartContext from '../Hooks/useCartContext';

const Cart = () => {
    const {cart , createOrGetCart} = useCartContext()

    useEffect(() => {
        console.log("Create of Get");
        createOrGetCart()
    }, [createOrGetCart]);
    return (
        <div>
           {JSON.stringify(cart)}
        </div>
    );
};

export default Cart;