
const Cart = ({ cartItems, onClear, onRemove }) => {
    return (
        <div>
            <ul className='m-5 list-disc'>
                {cartItems.map(item => (
                    <li onClick={() => onRemove(item)} key={item}> {item}</li>
                ))}
            </ul>
            <button onClick={onClear} className="bg-blue-500 rounded-sm text-white px-3 py-2">Clear cart</button>
        </div>
    );
};

export default Cart;