import React from 'react';
import { Navbar } from '../components/Navbar';
import { Hero } from '../components/Hero';
import { Stats } from '../components/Stats';
import { Jobs } from '../components/Jobs';

import { Services } from '../components/Services';
import { Features } from '../components/Features';
import { Testimonials } from '../components/Testimonials';

import { Footer } from '../components/Footer';
import ContactForm from "../components/Contact";
export function LandingPage() {
  return (
    <div className="min-h-screen bg-white font-sans text-slate-900">
      <Navbar />
      <main>
        <Hero />
        <Stats /> 
        <Jobs />
       
        <Services />
        <Features />
        <Testimonials />
        
      </main>
      <ContactForm />
      <Footer />
    </div>);

}