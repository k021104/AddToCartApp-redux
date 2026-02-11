import React, { useEffect, useState } from 'react'
import { useDispatch } from 'react-redux';
import { addToCart } from '../redux/cartSlice';
import './products.css';

// const products = [
//     { id: 1, name: "Laptop", price: 50000 },
//     { id: 2, name: 'Phone', price: 20000 },
//     { id: 3, name: 'Headphones', price: 3000 },
// ];

export default function Products() {
    const [products, setProducts] = useState([]);
    // const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetch("https://fakestoreapi.com/products")
            .then(res => res.json())
            .then(data => setProducts(data));
    }, []);

    const dispatch = useDispatch();

    return (
        <>
            <h1>Products</h1>
            <div className="product-container">
                {products.map((product) => (
                    <div className="product-card" key={product.id}>
                        <img src={product.image} alt={product.title} />

                        <h4>{product.title}</h4>

                        <p>₹{product.price}</p>

                        <button onClick={() => dispatch(addToCart(product))}>
                            Add To Cart
                        </button>
                    </div>
                ))}
            </div>
        </>
    );
}
