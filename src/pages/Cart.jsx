
import { useEffect } from 'react';
import useCartContext from '../Hooks/useCartContext';

const Cart = () => {
    const {createCart} = useCartContext()

    useEffect(() => {createCart()}, [])
    return (
        <div>
            This is Cart page
        </div>
    );
};

export default Cart;