import React from 'react';
import { Quote } from 'lucide-react';
import './Testimonial.css';

const testimonials = [
    {
        id: 1,
        name: "Sarah Jenkins",
        role: "Verified Buyer",
        content: "I've replaced my entire morning routine with EcoGoods rituals. The quality connects me to the present moment in a way I didn't expect.",
        image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=2574&auto=format&fit=crop"
    },
    {
        id: 2,
        name: "Michael Chen",
        role: "Eco Enthusiast",
        content: "The zero-waste starter kit is a revelation. Elegance without excess. It's rare to find a brand that honors both design and the earth.",
        image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=2574&auto=format&fit=crop"
    },
    {
        id: 3,
        name: "Emma Wilson",
        role: "Interior Designer",
        content: "As a designer, I value aesthetics above all. These pieces aren't just sustainable; they are sculptural objects that elevate my living space.",
        image: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=2864&auto=format&fit=crop"
    }
];

const Testimonial = () => {
    return (
        <section id="testimonials" className="testimonial-section">
            <div className="container">
                <div className="section-header">
                    <span className="section-subtitle">Community Stories</span>
                    <h2 className="section-title">What Our Customers Say</h2>
                </div>

                <div className="testimonial-grid">
                    {testimonials.map((item) => (
                        <div key={item.id} className="testimonial-card">
                            <Quote size={32} className="quote-icon" />
                            <p className="testimonial-content">"{item.content}"</p>
                            <div className="testimonial-author">
                                <img src={item.image} alt={item.name} className="author-image" />
                                <div className="author-info">
                                    <span className="author-name">{item.name}</span>
                                    <span className="author-role">{item.role}</span>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Testimonial;
