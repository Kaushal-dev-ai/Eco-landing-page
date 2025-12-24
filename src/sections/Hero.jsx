import React from 'react';
import { ArrowRight } from 'lucide-react';
import './Hero.css';

const Hero = () => {
    return (
        <section id="home" className="hero-section">
            <div className="container hero-container">
                <div className="hero-content fade-in">
                    <span className="hero-subtitle">Est. 2024 • Ethical Luxury</span>
                    <h1 className="hero-title">
                        Design for the <br />
                        <span className="highlight">Conscious Home.</span>
                    </h1>
                    <p className="hero-description">
                        Curating timeless artifacts that honor the earth. sustainable luxury for the modern ritual.
                    </p>
                    <div className="hero-actions">
                        <a href="#products" className="btn btn-primary">
                            Explore Collection <ArrowRight size={20} />
                        </a>
                        <a href="#about" className="btn btn-outline">
                            Our Philosophy
                        </a>
                    </div>

                    <div className="hero-stats">
                        <div className="stat-item">
                            <span className="stat-number">CO₂</span>
                            <span className="stat-label">Neutral Shipping</span>
                        </div>
                        <div className="stat-item">
                            <span className="stat-number">100%</span>
                            <span className="stat-label">Artisan Crafted</span>
                        </div>
                        <div className="stat-item">
                            <span className="stat-number">4.9</span>
                            <span className="stat-label">Client Trust</span>
                        </div>
                    </div>
                </div>

                <div className="hero-image-wrapper fade-in">
                    <div className="hero-image-bg"></div>
                    <img
                        src="https://images.unsplash.com/photo-1595341888016-a392ef81b7de?q=80&w=2679&auto=format&fit=crop"
                        alt="Eco-friendly products"
                        className="hero-image"
                    />
                    <div className="floating-card">
                        <span>🌿 Zero Waste</span>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Hero;
