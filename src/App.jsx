import { useState } from 'react'
import './App.css'
import Cart from './components/Cart'
import Navbar from './components/Navbar'




function App() {
  const [cartItems, setCartItems] = useState(['pr1', 'pr2', 'p3','p4']);

  const handleProductRemove = (item) => {
    setCartItems(cartItems.filter(product => product != item));
  };
  return (
    <div>
      <Navbar cartItemsCount={cartItems.length}></Navbar>
      <Cart cartItems={cartItems} onClear={() => setCartItems([])} onRemove={handleProductRemove}></Cart>
    </div>
  )
}

export default App
