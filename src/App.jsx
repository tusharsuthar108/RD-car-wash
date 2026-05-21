import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Services from './components/Services';
import About from './components/About';
import Reviews from './components/Reviews';
import BusinessCard from './components/BussinessCard';
import Contact from './components/Contact';
import Footer from './components/Footer';

function App() {
  return (
    <>
      <Navbar />
      <div id="home"><Hero /></div>
      
      <div id="services"><Services /></div>
      <div id="about"><About /></div>
      <div id="reviews"><Reviews /></div>
      <div id="contact"><Contact /></div>
      <div id="businesscard"><BusinessCard /></div>
      <Footer />
    </>
  );
}

export default App;