import React from 'react';

// Importamos todos nuestros componentes
import { HeaderComponent } from './components/Header';
import { Hero } from './components/Hero';
import { About } from './components/About';
import { Services } from './components/Services';
import { Testimonials } from './components/Testimonials';
import { Contact } from './components/Contact';
import { FooterComponent } from './components/Footer';

function App() {
  return (
    <>
      <HeaderComponent />
      <main>
        <Hero />
        <About />
        <Services />
        <Testimonials />
        <Contact />
      </main>
      <FooterComponent />
    </>
  );
}

export default App;