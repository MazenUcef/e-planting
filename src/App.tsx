import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';
import { useSelector } from 'react-redux';
import ProductList from './components/ProductList';
import AboutUs from './components/AboutUs';
import CartItems from './components/CartItem';
import type { CartItem } from './redux/CartSlice';


export default function App() {
  const cart = useSelector((state: any) => state.cart);


  return (
    <BrowserRouter>
      <nav>
        <Link to="/">Home</Link>
        <Link to="/products">Products</Link>
        <Link to="/cart">Cart ({cart.totalQuantity})</Link>
      </nav>


      <Routes>
        <Route path="/" element={<AboutUs />} />
        <Route path="/products" element={<ProductList />} />
        <Route path="/cart" element={
          <div>
            {cart.items.map((item:any) => (
              <CartItems key={item.id} item={item} />
            ))}
            <h3>Total: ${cart.totalPrice}</h3>
            <button>Checkout</button>
          </div>
        } />
      </Routes>
    </BrowserRouter>
  );
}