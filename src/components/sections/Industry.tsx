import React, { useState } from 'react';
import { IndustryItem } from '../../data/mockData';

export const Industry: React.FC = () => {
  const [activeTab, setActiveTab] = useState<string>('Fintech');
  const currentIndustry =
    industryItems.find((item) => item.id === activeTab) || industryItems[0];

  return (
    <section className='py-20 bg-black px-4 sm:px-6 lg:px-8 border-t border-gray-950'>
      <div className='max-w-7xl mx-auto space-y-2 mb-12'>
        <h2 className='text-xl sm:text-2xl font-bold text-white'>
          Built for Your Industry
        </h2>
        <p className='text-xs text-gray-500'>
          We’ve helped companies across industries launch smarter, faster, and
          more securely.
        </p>
      </div>
      <div className='max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 items-center'>
        <div className='lg:col-span-4 flex flex-row lg:flex-col overflow-x-auto lg:overflow-x-visible border-b lg:border-b-0 border-gray-900 pb-2 lg:pb-0 gap-2'>
          {industryItems.map((item) => (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className={`whitespace-nowrap text-left px-4 py-3 text-xs font-semibold tracking-wider transition-all border-b-2 lg:border-l-2 cursor-pointer ${activeTab === item.id ? 'border-orange-600 text-white' : 'border-transparent text-gray-500 hover:text-gray-300'}`}
            >
              {item.title}
            </button>
          ))}
        </div>
        <div className='lg:col-span-8 grid grid-cols-1 md:grid-cols-2 gap-6 bg-black border border-gray-900 rounded-2xl p-6 items-center'>
          <div className='space-y-4'>
            <h3 className='text-base font-bold text-white'>
              {currentIndustry.title}
            </h3>
            <p className='text-xs text-gray-400 leading-relaxed'>
              {currentIndustry.description}
            </p>
          </div>
          <div className='h-44 rounded-xl overflex-hidden bg-gray-900 border border-gray-800'>
            <img
              src={currentIndustry.imageURL}
              alt={currentIndustry.title}
              className='w-full h-full object-cover'
            />
          </div>
        </div>
      </div>
    </section>
  );
};
