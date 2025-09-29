
import React from 'react';
import { products } from '../data/products';
import { useCart } from '../context/CartContext';
import './ProductList.css';

const ProductCard = ({ product }) => {
    const { addToCart } = useCart();

    const formattedPrice = new Intl.NumberFormat('en-US', {
        style: 'currency',
        currency: 'USD',
    }).format(product.price);

    return (
        <div className="product-card">
            <div className="product-image-container">
                <img src={product.image} alt={product.name} className="product-image" />
            </div>
            <div className="product-info">
                <h3 className="product-name">{product.name}</h3>
                <p className="product-price">{formattedPrice}</p>
                <button className="btn-add-to-cart" onClick={() => addToCart(product)}>Agregar al Carrito</button>
            </div>
        </div>
    );
};

const ProductList = () => {
    return (
        <div className="product-list-container">
            <h2 className="product-list-title">Nuestros Productos</h2>
            <div className="product-list">
                {products.map(product => (
                    <ProductCard key={product.id} product={product} />
                ))}
            </div>
        </div>
    );
};

export default ProductList;
