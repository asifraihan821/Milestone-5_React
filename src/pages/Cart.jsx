import { Suspense, useEffect, useState } from "react";
import useCartContext from "../Hooks/useCartContext";
import CartItemList from "../components/Cart/CartItemList";
import CartSummary from "../components/Cart/CartSummary";

const Cart = () => {
  const {
    cart,
    loading,
    cartId,
    createOrGetCart,
    UpdateCartItemQuantity,
    deleteCartItems,
  } = useCartContext();

  const [localCart, setLocalCart] = useState(cart || { items: [] });

  useEffect(() => {
    if (!cart && !loading) createOrGetCart();
  }, [cart, loading, createOrGetCart]);

  useEffect(() => {
    setLocalCart(cart);
  }, [cart]);

  if (loading) return <p>Loading...</p>;
  if (!localCart || !localCart.items) return <p>no cart found</p>;

  const handleUpdateQuantity = async (itemId, newQuantity) => {
    const pervLocalCartCopy = localCart; //store a copy of localCart;

    setLocalCart((pervLocalCart) => {
      const updatedItems = pervLocalCart.items.map((item) =>
        item.id === itemId
          ? {
              ...item,
              quantity: newQuantity,
              total_price: item.product.price * newQuantity,
            }
          : item
      );
      return {
        ...pervLocalCart,
        items: updatedItems,
        total_price: updatedItems.reduce(
          (sum, item) => sum + item.total_price,
          0
        ),
      };
    });
    try {
      await UpdateCartItemQuantity(itemId, newQuantity);
    } catch (error) {
      console.log(error);
      setLocalCart(pervLocalCartCopy); //rollback to previous state if api fails
    }
  };

  const handleRemoveItem = async (itemId) => {
    setLocalCart((pervLocalCart) => {
      const updatedItems = pervLocalCart.items.filter(
        (item) => item.id != itemId
      );
      return {
        ...pervLocalCart,
        items: updatedItems,
        total_price: updatedItems.reduce(
          (sum, item) => sum + item.total_price,
          0
        ),
      };
    });
    try {
      await deleteCartItems(itemId);
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div className="container mx-auto px-4 py-4">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div>
          <Suspense fallback={<p>Loading...</p>}>
            <CartItemList
              items={localCart.items}
              handleUpdateQuantity={handleUpdateQuantity}
              handleRemoveItem={handleRemoveItem}
            ></CartItemList>
          </Suspense>
        </div>
        <div>
          <CartSummary
            totalPrice={localCart.total_price}
            itemCount={localCart.items.length}
            cartId={cartId}
          />
        </div>
      </div>
    </div>
  );
};

export default Cart;
