import React from 'react';
import { ShoppingBag, Star } from 'lucide-react';
import './Product.css';

const products = [
    {
        id: 1,
        name: "Ritual Bamboo Brush",
        price: 12.99,
        image: "src/assets/sara-groblechner-7TgbRVEYdYY-unsplash.jpg",
        category: "Personal Care"
    },
    {
        id: 2,
        name: "Therma Vessel",
        price: 24.99,
        image: "https://www.mynavyexchange.com/products/images/large/15517131_410.jpg",
        category: "On the Go"
    },
    {
        id: 3,
        name: "Market Day Tote",
        price: 18.50,
        image: "https://images.unsplash.com/photo-1597484661643-2f5fef640dd1?q=80&w=2579&auto=format&fit=crop",
        category: "Accessories"
    },
    {
        id: 4,
        name: "Midnight Soy Candle",
        price: 32.00,
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT1YX04uqHYrNjGO_LPnCdw8Tm6p8L4vbVffQ&s",
        category: "Home"
    }
];

const Product = ({ addToCart }) => {
    return (
        <section id="products" className="product-section">
            <div className="container">
                <div className="section-header">
                    <span className="section-subtitle">Selected Works</span>
                    <h2 className="section-title">Curated Essentials</h2>
                </div>

                <div className="product-grid">
                    {products.map((product) => (
                        <div key={product.id} className="product-card">
                            <div className="product-image-container">
                                <img src={product.image} alt={product.name} className="product-image" />
                                <button
                                    className="add-to-cart-btn-overlay"
                                    onClick={() => addToCart(product)}
                                >
                                    <ShoppingBag size={20} /> Add to Cart
                                </button>
                                <div className="product-badge">Top Rated</div>
                            </div>
                            <div className="product-info">
                                <span className="product-category">{product.category}</span>
                                <h3 className="product-name">{product.name}</h3>
                                <div className="product-meta">
                                    <span className="product-price">${product.price.toFixed(2)}</span>
                                    <div className="product-rating">
                                        <Star size={14} fill="#FFD700" color="#FFD700" />
                                        <span>4.9</span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>

                <div className="view-all-container">
                    <a href="#" className="btn btn-outline">View All Products</a>
                </div>
            </div>
        </section>
    );
};

export default Product;
