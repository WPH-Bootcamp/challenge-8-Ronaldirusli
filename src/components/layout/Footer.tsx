import React, { useState } from 'react';
import { NavigationItem } from '../../data/mockData';
import { Services } from '../sections/Services';

export const Footer: React.FC = () => {
  const [FormData, setFormData] = useState({
    name: '',
    email: '',
    message: '',
    services: [] as string[],
  });

  const handleCheckbox = (service: string) => {
    if (FormData.services.includes(service)) {
      setFormData({
        ...FormData,
        services: FormData.services.filter((s) => s !== service),
      });
    } else {
      setFormData({
        ...FormData,
        services: [...FormData.services, service],
      });
    }
  };
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Form Submitted:', FormData);
    alert('Thankyou for reaching out! We will contact you soon.');
  };
  return (
    <footer className='bg-black border-t border-gray-900 pt-20 pb-12 px-4 sm:px-6 lg:px-8'>
      <div
        id='contact'
        className='max-w-3xl mx-auto text-center space-y-6 mb-12'
      >
        <h2 className='text-2xl sm:text-3xl font-bold text-white tracking-tight'>
          Ready to Start? Let's Talk.
        </h2>
        <p className='text-xs text-gray-500'>
          Tell us what you beed, and we'll get back to you soon.
        </p>
      </div>
      <form
        onSubmit={handleSubmit}
        className='max-w-2xl mx-auto space-y-6 mb-24'
      >
        <div className='space-y-2'>
          <label className='block text-xs font-semibold text-gray-400 uppercase tracking-wide'>
            Name
          </label>
          <input
            type='text'
            placeholder='Enter your name'
            value={FormData.name}
            onChange={(e) => setFormData({ ...FormData, name: e.target.value })}
            className='w-full bg-gray-900 border border-gray-800 rounded-xl px-4 py-3 text-xs text-white placeholder-gray-600 focus:outline-none focus:border-orange-600 transition-colors'
            required
          />
        </div>
        <div className='space-y-2'>
          <label className='block text-xs font-semibold text-gray-400 uppercase tracking-wide'>
            Email
          </label>
          <input
            type='email'
            placeholder='Enter your email'
            value={FormData.email}
            onChange={(e) =>
              setFormData({ ...FormData, email: e.target.value })
            }
            className='w-full bg-gray-900 border border-gray-800 rounded-xl px-4 py-3 text-xs text-white placeholder-gray-600 focus:outline-none focus:border-orange-600 transition-colors'
            required
          />
        </div>
        <div className='space-y-2'>
          <label className='block text-xs font-semibold text-gray-400 uppercase tracking-wide'>
            Message
          </label>
          <textarea
            rows={4}
            placeholder='Enter your message'
            value={FormData.message}
            onChange={(e) =>
              setFormData({ ...FormData, message: e.target.value })
            }
            className='w-full bg-gray-900 border border-gray-800 rounded-xl px-4 py-3 text-xs text-white placeholder-gray-600 focus:outline-none focus:border-orange-600 transition-colors'
            required
          />
        </div>
        <div className='space-y-3'>
          <label className='block text-xs font-semibold text-gray-400 uppercase tracking-wider'>
            Services
          </label>
          <div className='grid grid-cols-1 sm:grid-cols-2 gap-3'>
            {availableServices.map((service, index) => (
              <label
                key={index}
                className='flex items-center space-x-3 bg-gray-900 border border-gray-800 rounded-xl p-3 cursor-pointer hover:bg-gray-800 transition-colors select-none'
              >
                <input
                  type='checkbox'
                  checked={FormData.services.includes(service)}
                  onChange={() => handleCheckbox(service)}
                  className='form-checkbox h-3.5 w-3.5 accent-orange-600 border-gray-800 bg-black rounded focus:ring-0'
                />
                <span className='text-xs text-gray-400 font-medium'>
                  {service}
                </span>
              </label>
            ))}
          </div>
        </div>
        <div className='pt-4'>
          <button
            type='submit'
            className='w-full bg-orange-600 text-white py-3.5 rounded-full font-bold text-xs tracking-wider uppercase shadow-lg shadow-orange-600 hover:bg-orange-700 transition-all cursor-pointer'
          >
            Send Message
          </button>
        </div>
      </form>
      <div className='max-w-7xl mx-auto bg-black border border-gray-900 rounded-2xl p-8 md:p-12 space-y-12'>
        <div className='flex flex-col md:flex-row justify-between items-start md:items-center gap-6'>
          <h3 className='text-xl sm:text-2xl font-bold text-white tracking-tight leading-tight'>
            LET'S DISCUSS <br className='hidden sm:inline' />
            YOUR IDEAS
          </h3>
          <div className='flex items-center gap-2 select-none'>
            <div className='w-4 h-4 bg-orange-600 rounded-sm transform rotate-12 flex items-center justify-center'>
              <div className='w-1 h-1 bg-black rounded-sm'></div>
            </div>
            <span className='text-white font-bold text-sm tracking-tight'>
              Your <span className='text-gray-400 font-medium'>Logo</span>
            </span>
          </div>
        </div>
        <div className='w-full h-px bg-gray-900'></div>
        <div className='flex flex-col md:flex-row justify-between items-center gap-6'>
          <div className='flex flex-wrap justify-center gap-6 sm:gap-8'>
            {navigationItems.map((item) => (
              <a
                key={item.id}
                href={item.href}
                className='text-xs font-semibold text-gray-400 hover:text-white uppercase transition-colors'
              >
                {item.label}
              </a>
            ))}
          </div>
          <div className='flex items-center gap-3'>
            {[
              {
                icon: '../assets/Social Media.png',
                href: 'https://www.facebook.com',
              },
              {
                icon: '../assets/Social Media(1).png',
                href: 'https://www.instagram.com',
              },
              {
                icon: '../assets/Social Media(2).png',
                href: 'https://www.linkedin.com',
              },
              {
                icon: '../assets/Social Media(3).png',
                href: 'https://www.tiktok.com',
              },
            ].map((social, i) => (
              <a
                key={i}
                href={social.href}
                className='w-7 h-7 rounded-full bg-black border border-gray-900 flex items-center justify-center text-xs text-gray-400 hover:text-white hover:border-gray-800 transition-all'
              >
                {social.icon}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
};
