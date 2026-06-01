import React from 'react';
import { Navbar } from '../components/layout/Navbar';
import { Hero } from '../components/sections/Hero';
import { About } from '../components/sections/About';
import { Process } from '../components/sections/Process';
import { Services } from '../components/sections/Services';
import { Industry } from '../components/sections/Industry';
import { Portofolio } from '../components/sections/Portofolio';
import { Testimonials } from '../components/sections/Testimonial';
import { Footer } from '../components/layout/Footer';
import { navItems } from '../data/mockData';

interface HomeProps {
  currentTheme: 'light' | 'dark';
  onToggleTheme: () => void;
}
export const Home: React.FC<HomeProps> = ({ currentTheme, onToggleTheme }) => {
  return (
    <div className='min-h-screen bg-black text-gray-200 dark:bg-white dark:text-gray-800 antialiased scroll-smooth'>
      <Navbar
        navItems={navItems}
        currentTheme={currentTheme}
        onToggleTheme={onToggleTheme}
      />
      <main>
        <Hero />
        <About />
        <Process />
        <Services />
        <Industry />
        <Portofolio />
        <Testimonials />
      </main>
      <Footer />
    </div>
  );
};
