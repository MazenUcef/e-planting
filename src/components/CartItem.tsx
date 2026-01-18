import React from 'react'
import { useDispatch } from 'react-redux';
import { decreaseQuantity, increaseQuantity, removeItem, type CartItem } from '../redux/CartSlice';

const CartItems = ({ item }: any) => {
    const dispatch = useDispatch();

    return (
        <div className="cart-item">
            <h4>{item.name}</h4>
            <p>Unit: ${item.price}</p>
            <p>Total: ${item.total}</p>
            <button onClick={() => dispatch(increaseQuantity(item.id))}>+</button>
            <button onClick={() => dispatch(decreaseQuantity(item.id))}>-</button>
            <button onClick={() => dispatch(removeItem(item.id))}>Delete</button>
        </div>
    );
}

export default CartItems