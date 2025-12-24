import React from 'react';
import { Mail, Instagram, Twitter, Facebook, ArrowRight } from 'lucide-react';
import './Contact.css';

const Contact = () => {
    return (
        <footer id="contact" className="contact-section">
            <div className="container">
                <div className="contact-grid">
                    <div className="contact-info">
                        <h3 className="footer-logo">EcoGoods</h3>
                        <p className="footer-desc">
                            Curating sustainable goods for a better tomorrow. Join us in making the world a greener place, one purchase at a time.
                        </p>
                        <div className="social-links">
                            <a href="#" className="social-link"><Instagram size={20} /></a>
                            <a href="#" className="social-link"><Twitter size={20} /></a>
                            <a href="#" className="social-link"><Facebook size={20} /></a>
                        </div>
                    </div>

                    <div className="footer-links">
                        <h4>Shop</h4>
                        <ul>
                            <li><a href="#">The Collection</a></li>
                            <li><a href="#">New Arrivals</a></li>
                            <li><a href="#">Best Sellers</a></li>
                            <li><a href="#">Gift Cards</a></li>
                        </ul>
                    </div>

                    <div className="footer-links">
                        <h4>Support</h4>
                        <ul>
                            <li><a href="#">FAQ</a></li>
                            <li><a href="#">Shipping & Returns</a></li>
                            <li><a href="#">Contact Us</a></li>
                            <li><a href="#">Privacy Policy</a></li>
                        </ul>
                    </div>

                    <div className="newsletter-signup">
                        <h4>Join the Inner Circle</h4>
                        <p>Receive exclusive access to new drops and eco-living journals.</p>
                        <form className="newsletter-form" onSubmit={(e) => e.preventDefault()}>
                            <div className="input-group">
                                <Mail size={18} className="input-icon" />
                                <input type="email" placeholder="Your email address" required />
                                <button type="submit" className="submit-btn"><ArrowRight size={18} /></button>
                            </div>
                        </form>
                    </div>
                </div>

                <div className="footer-bottom">
                    <p>&copy; 2024 EcoGoods. All rights reserved.</p>
                    <p>Designed with intention.</p>
                </div>
            </div>
        </footer>
    );
};

export default Contact;
