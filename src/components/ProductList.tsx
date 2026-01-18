import React from 'react'
import { useDispatch } from 'react-redux';
import { addItem } from '../redux/CartSlice';


const plants = [
    { id: 1, name: 'Lavender', price: 10, category: 'Aromatic', desc: 'Relaxing fragrance' },
    { id: 2, name: 'Mint', price: 8, category: 'Medicinal', desc: 'Good for digestion' },
    { id: 3, name: 'Aloe Vera', price: 12, category: 'Medicinal', desc: 'Skin healing plant' },
    { id: 4, name: 'Rosemary', price: 9, category: 'Aromatic', desc: 'Fresh aroma' }
];

const ProductList = () => {
    const dispatch = useDispatch();
    return (
        <div className='products'>
            {plants.map(p => (
                <div key={p.id} className="card">
                    <h3>{p.name}</h3>
                    <p>{p.desc}</p>
                    <p>${p.price}</p>
                    <button onClick={() => dispatch(addItem(p))}>Add to Cart</button>
                </div>
            ))}
        </div>
    )
}

export default ProductList