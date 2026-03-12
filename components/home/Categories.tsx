"use client";

import React, { useRef } from 'react';
import Link from 'next/link'; 

const CATEGORIES = [
  { id: 1, name: 'Phones', slug: 'phones' },
  { id: 2, name: 'Computers', slug: 'computers' },
  { id: 3, name: 'SmartWatch', slug: 'smartwatch' },
  { id: 4, name: 'Camera', slug: 'camera' },
  { id: 5, name: 'HeadPhones', slug: 'headphones' },
  { id: 6, name: 'Gaming', slug: 'gaming' },
  { id: 7, name: 'Accessories', slug: 'accessories' },
  { id: 8, name: 'Tablets', slug: 'tablets' },
];

export default function Categories() {
  const scrollRef = useRef<HTMLDivElement>(null);

  const scroll = (direction: 'left' | 'right') => {
    if (scrollRef.current) {
      const scrollAmount = 202; 
      scrollRef.current.scrollBy({
        left: direction === 'left' ? -scrollAmount : scrollAmount,
        behavior: 'smooth',
      });
    }
  };

  return (
    <section className="w-full py-10  mt-20">
      <div className="flex items-end justify-between mb-10">
        <div className="flex flex-col gap-5">
          <div className="flex items-center gap-4">
            <div className="w-5 h-10 bg-[#DB4444] rounded" />
            <span className="text-[#DB4444] font-bold text-sm">Categories</span>
          </div>
          <h2 className="text-4xl font-semibold tracking-tight">Browse By Category</h2>
        </div>
        
        <div className="flex gap-2">
          <button 
            onClick={() => scroll('left')}
            className="w-11 h-11 rounded-full bg-[#F5F5F5] flex items-center justify-center hover:bg-gray-200 transition-all active:scale-90"
            aria-label="Previous"
          >
            <span className="text-xl">←</span>
          </button>
          <button 
            onClick={() => scroll('right')}
            className="w-11 h-11 rounded-full bg-[#F5F5F5] flex items-center justify-center hover:bg-gray-200 transition-all active:scale-90"
            aria-label="Next"
          >
            <span className="text-xl">→</span>
          </button>
        </div>
      </div>

      <div 
        ref={scrollRef}
        className="flex gap-8 overflow-x-auto no-scrollbar scroll-smooth snap-x pb-4"
      >
{CATEGORIES.map((cat) => (
  <Link 
    key={cat.id}
    href={`/ViewAll?category=${cat.slug}`} 
    className="min-w-[170px] h-[145px] border border-black/30 rounded flex items-center justify-center hover:bg-[#DB4444] hover:border-[#DB4444] hover:text-white transition-all cursor-pointer snap-start group"
  >
    <span className="text-base font-medium">{cat.name}</span>
  </Link>
))}
      </div>
    </section>
  );
}