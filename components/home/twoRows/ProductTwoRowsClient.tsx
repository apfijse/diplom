"use client";

import React, { useRef } from 'react';
import { Product } from '@/lib/interfaces';
import ProductCard from '../../general/ProductCart';
import Link from 'next/link';

interface Props {
  title: string;
  subtitle: string;
  products: Product[];
  favoritedIds: string[]; 
}

export default function ProductTwoRowsClient({ 
  title, 
  subtitle, 
  products,
  favoritedIds 
}: Props) {
  

  const row1Ref = useRef<HTMLDivElement>(null);
  const row2Ref = useRef<HTMLDivElement>(null);


  if (products.length === 0) {
    return null;
  }

  const scroll = (direction: 'left' | 'right') => {
    const scrollAmount = 350;
    const offset = direction === 'left' ? -scrollAmount : scrollAmount;
    
    [row1Ref, row2Ref].forEach(ref => {
      ref.current?.scrollBy({ left: offset, behavior: 'smooth' });
    });
  };

  const half = Math.ceil(products.length / 2);
  const firstRow = products.slice(0, half);
  const secondRow = products.slice(half);

  return (
    <section className="w-full py-10 max-w-[1170px] mx-auto overflow-hidden">

      <div className="flex flex-col gap-5 mb-10 px-4">
        <div className="flex items-center gap-4">
          <div className="w-5 h-10 bg-[#DB4444] rounded" />
          <span className="text-[#DB4444] font-bold text-sm uppercase">{subtitle}</span>
        </div>
        
        <div className="flex items-end justify-between">
          <h2 className="text-3xl md:text-4xl font-semibold tracking-wider">{title}</h2>
          <div className="flex gap-2">
            <button 
              onClick={() => scroll('left')} 
              className="w-11 h-11 rounded-full bg-[#F5F5F5] flex items-center justify-center hover:bg-gray-200 transition-all"
              aria-label="Scroll left"
            >
              ←
            </button>
            <button 
              onClick={() => scroll('right')} 
              className="w-11 h-11 rounded-full bg-[#F5F5F5] flex items-center justify-center hover:bg-gray-200 transition-all"
              aria-label="Scroll right"
            >
              →
            </button>
          </div>
        </div>
      </div>


      <div className="flex flex-col gap-8">
        <div 
          ref={row1Ref}
          className="flex gap-8 overflow-x-auto no-scrollbar scroll-smooth snap-x px-4"
        >
          {firstRow.map((product) => (
            <div key={product.id} className="snap-start">
              <ProductCard 
                product={product} 

              />
            </div>
          ))}
        </div>

        <div 
          ref={row2Ref}
          className="flex gap-8 overflow-x-auto no-scrollbar scroll-smooth snap-x px-4"
        >
          {secondRow.map((product) => (
            <div key={product.id} className="snap-start">
              <ProductCard 
                product={product} 

              />
            </div>
          ))}
        </div>
      </div>

      <div className="flex justify-center mt-12">
        <Link 
          href="/ViewAll" 
          className="bg-[#DB4444] text-white px-12 py-4 rounded font-medium hover:bg-[#bd3a3a] transition-all"
        >
          View All Products
        </Link>
      </div>
    </section>
  );
}