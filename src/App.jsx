import React, { useState } from 'react';
import Navbar from './components/Navbar';
import Cart from './components/Cart';
import Hero from './sections/Hero';
import About from './sections/About';
import Product from './sections/Product';
import Testimonial from './sections/Testimonial';
import Contact from './sections/Contact';
import './index.css';

function App() {
  const [cartItems, setCartItems] = useState([]);
  const [isCartOpen, setIsCartOpen] = useState(false);

  const addToCart = (product) => {
    setCartItems([...cartItems, product]);
    setIsCartOpen(true);
  };

  const removeFromCart = (index) => {
    const newCart = [...cartItems];
    newCart.splice(index, 1);
    setCartItems(newCart);
  };

  return (
    <div className="App">
      <Navbar
        cartCount={cartItems.length}
        onOpenCart={() => setIsCartOpen(true)}
      />

      <Cart
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        cartItems={cartItems}
        removeFromCart={removeFromCart}
      />

      <main>
        <Hero />
        <About />
        <Product addToCart={addToCart} />
        <Testimonial />
        <Contact />
      </main>
    </div>
  );
}

export default App;
