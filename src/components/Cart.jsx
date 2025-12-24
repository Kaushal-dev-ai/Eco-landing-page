import React from 'react';
import { X, Trash2, ArrowRight, ShoppingBag } from 'lucide-react';
import './Cart.css';

const Cart = ({ isOpen, onClose, cartItems, removeFromCart }) => {
    const total = cartItems.reduce((acc, item) => acc + item.price, 0);

    return (
        <>
            <div className={`cart-overlay ${isOpen ? 'open' : ''}`} onClick={onClose}></div>
            <div className={`cart-drawer ${isOpen ? 'open' : ''}`}>
                <div className="cart-header">
                    <h3>Your Bag ({cartItems.length})</h3>
                    <button className="close-cart" onClick={onClose}>
                        <X size={24} />
                    </button>
                </div>

                <div className="cart-content">
                    {cartItems.length === 0 ? (
                        <div className="empty-cart">
                            <ShoppingBag size={48} />
                            <p>Your collection awaits.</p>
                            <button className="btn btn-outline" onClick={onClose}>Start Shopping</button>
                        </div>
                    ) : (
                        <div className="cart-items">
                            {cartItems.map((item, index) => (
                                <div key={`${item.id}-${index}`} className="cart-item">
                                    <img src={item.image} alt={item.name} className="cart-item-image" />
                                    <div className="cart-item-details">
                                        <h4>{item.name}</h4>
                                        <p className="cart-item-price">${item.price.toFixed(2)}</p>
                                    </div>
                                    <button
                                        className="remove-item"
                                        onClick={() => removeFromCart(index)} // Using index for simplicity due to duplicates
                                    >
                                        <Trash2 size={18} />
                                    </button>
                                </div>
                            ))}
                        </div>
                    )}
                </div>

                {cartItems.length > 0 && (
                    <div className="cart-footer">
                        <div className="cart-total">
                            <span>Total</span>
                            <span>${total.toFixed(2)}</span>
                        </div>
                        <button className="btn btn-primary checkout-btn">
                            Proceed to Checkout <ArrowRight size={20} />
                        </button>
                        <p className="shipping-note">Shipping & taxes calculated at checkout</p>
                    </div>
                )}
            </div>
        </>
    );
};

export default Cart;
