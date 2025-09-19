import { useCallback, useEffect, useState } from 'react';
import authApiClient from '../services/auth-api-client';

const useCart = () => {
    const [authToken] = useState(() => JSON.parse(localStorage.getItem("authTokens")).access);

    const [cart, setCart] = useState(null);
    const [cartId, setCartId] = useState(() => localStorage.getItem("cartId"))
    const [loading, setLoading] = useState(false);

     // Crate a new cart
  const createOrGetCart = useCallback(async () => {
    setLoading(true);
    try {
      console.log(authToken);
      const response = await authApiClient.post("/carts/");
      if (!cartId) {
        localStorage.setItem("cartId", response.data.id);
        setCartId(response.data.id);
      }
      setCart(response.data);
    } catch (error) {



        
      console.log(error);
    } finally {
      setLoading(false);
    }
  }, [authToken, cartId]);

    //Create a new cart
//     const createOrGetCart = useCallback(async () => {
//     setLoading(true);
//     try {
//         let response;
//         if (cartId) {
//             // get if the previous cart exist
//             response = await authApiClient.get(`/carts/${cartId}/`);
//         } else {
//             // either create new
//             response = await authApiClient.post("/carts/");
//             localStorage.setItem("cartId", response.data.id);
//             setCartId(response.data.id);
//         }
//         setCart(response.data);
//     } catch (error) {
//         console.log(error);
//     } finally {
//         setLoading(false);
//     }
// }, [authToken, cartId]);


    //add items to the cart
    const AddCartItems = useCallback(async (product_id, quantity) => {
        setLoading(true);
        if(!cartId) await createOrGetCart();
        try{
            const response = await authApiClient.post(`/carts/${cartId}/items/`, {product_id, quantity,
            });
            return response.data;
        }catch(error) {
            console.log("Error Adding items", error);
        }finally {
        setLoading(false);
      }
    }, [cartId, createOrGetCart]);

    //update item quantiy
    const UpdateCartItemQuantity = useCallback(async(itemId, quantity) => {

        try{
            await authApiClient.patch(`/carts/${cartId}/items/${itemId}/`, {quantity,});
        } catch (error) {
            console.log("error updating cart items", error);
        }finally{
            setLoading(false);
        }
    }, [cartId]
);

//deleteCart Items
const deleteCartItems = useCallback(async (itemId) => {
    try{
        await authApiClient.delete(`/carts/${cartId}/items/${itemId}/`);
    }catch(error) {
        console.log(error);
    }
}, [cartId])

useEffect(() => {
    const initializeCart = async() => {
        setLoading(true);
        await createOrGetCart();
        setLoading(false);
    };
    initializeCart();
}, [createOrGetCart])

    return {cart,loading,cartId, createOrGetCart,AddCartItems, UpdateCartItemQuantity, deleteCartItems, };
};

export default useCart;