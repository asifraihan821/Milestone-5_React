import { useState } from 'react'
import './App.css'
import Cart from './components/Cart'
import Navbar from './components/Navbar'
import APIFetch from './components/APIFetch';
import Form from './components/Form';
import FormState from './components/FormState';
import HookForm from './components/HookForm';
import CartApp from './cart/CartApp';
import CartAppAgain from './cart/CartAppAgain';



function App() {
  const [cartItems, setCartItems] = useState(['pr1', 'pr2', 'p3','p4']);

  const handleProductRemove = (item) => {
    setCartItems(cartItems.filter(product => product != item));
  };
  return (
    <div>
      {/* <Navbar cartItemsCount={cartItems.length}></Navbar>
      <Cart cartItems={cartItems} onClear={() => setCartItems([])} onRemove={handleProductRemove}></Cart> */}
    {/* <APIFetch></APIFetch> */}
    <CartApp></CartApp>
    </div>

  )
}

export default App
