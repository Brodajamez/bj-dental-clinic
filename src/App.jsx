import React from 'react';
import ThemeProvider from './components/ThemeProvider';
import ThemeSwitcher from './components/ThemeSwitcher';
import WhatsAppButton from './components/WhatsAppButton';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Services from './components/Services';
import About from './components/About';
import Testimonials from './components/Testimonials';
import Blog from './components/Blog';
import Contact from './components/Contact';
import Appointment from './components/Appointment';
import Footer from './components/Footer';
import './App.css';

function App() {
  return (
    <ThemeProvider>
      <div className="App">
        <Navbar />
        <Hero />
        <Services />
        <About />
        <Appointment />
        <Testimonials />
        <Blog />
        <Contact />
        <Footer />
        <ThemeSwitcher />
        <WhatsAppButton />
      </div>
    </ThemeProvider>
  );
}

export default App;