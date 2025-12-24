import React from 'react';
import { Leaf, Heart, Recycle, ShieldCheck } from 'lucide-react';
import './About.css';

const features = [
    {
        icon: <Leaf size={40} />,
        title: "Nature's Finest Fibers",
        desc: "Sourced from the earth's purest reserves. 100% biodegradable, organic, and gentle on the soul."
    },
    {
        icon: <Heart size={40} />,
        title: "Ethically Curated",
        desc: "Honoring the hands that create. We ensure fair dignity and safety for every artisan partner."
    },
    {
        icon: <Recycle size={40} />,
        title: "Circular Packaging",
        desc: "A pledge to the planet. Every parcel arrives in compostable materials, returning to dust without trace."
    },
    {
        icon: <ShieldCheck size={40} />,
        title: "Certified Excellence",
        desc: "Uncompromising standards. Rigorously tested to meet the apex of global sustainability benchmarks."
    }
];

const About = () => {
    return (
        <section id="about" className="about-section">
            <div className="container">
                <div className="section-header">
                    <span className="section-subtitle">Our Philosophy</span>
                    <h2 className="section-title">The Art of Sustainability</h2>
                    <p className="section-description">
                        True luxury lies in mindfulness. We painstakingly source materials that tell a story of renewal, crafting heirlooms for a better world.
                    </p>
                </div>

                <div className="features-grid">
                    {features.map((feature, index) => (
                        <div key={index} className="feature-card">
                            <div className="feature-icon">
                                {feature.icon}
                            </div>
                            <h3 className="feature-title">{feature.title}</h3>
                            <p className="feature-desc">{feature.desc}</p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default About;
