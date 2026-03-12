"use client";

import React, { useRef, useEffect, useState } from 'react';
import { Product, Sale } from '@/lib/interfaces';
import ProductCard from '../../general/ProductCart';
import Link from 'next/link';

interface FlashSalesProps {
  products: Product[];  
  title: string;
  subtitle: string;
  sale: Sale;
}

export default function FlashSalesCountdown({ 
  products, 
  title, 
  subtitle,
  sale 
}: FlashSalesProps) {
  const scrollRef = useRef<HTMLDivElement>(null);
  const [time, setTime] = useState({
    days: "00",
    hours: "00",
    minutes: "00",
    seconds: "00"
  });


  useEffect(() => {
    const interval = setInterval(() => {
      const diff = new Date(sale.end_date).getTime() - new Date().getTime();
      if (diff <= 0) {
        clearInterval(interval); 
      } else {
        setTime({
          days: Math.floor(diff / (1000 * 60 * 60 * 24)).toString().padStart(2, '0'),
          hours: Math.floor((diff / (1000 * 60 * 60)) % 24).toString().padStart(2, '0'),
          minutes: Math.floor((diff / (1000 * 60)) % 60).toString().padStart(2, '0'),
          seconds: Math.floor((diff / 1000) % 60).toString().padStart(2, '0')
        });
      }
    }, 1000);

    return () => clearInterval(interval);
  }, [sale.end_date]);

  const scroll = (direction: 'left' | 'right') => {
    if (scrollRef.current) {
      scrollRef.current.scrollBy({ left: direction === 'left' ? -300 : 300, behavior: 'smooth' });
    }
  };


  if (products.length === 0) return null;



  return (
    <section className="w-full py-10">
      <div className="flex flex-col gap-6 mb-10">
        <div className="flex items-center gap-4">
          <div className="w-5 h-10 bg-[#DB4444] rounded" > </div>
          <span className="text-[#DB4444] font-bold text-sm uppercase">{subtitle}</span>
        </div>

        <div className="flex flex-wrap items-end justify-between gap-y-6">
         <div className="flex flex-wrap items-end gap-10 md:gap-20">
            <h2 className="text-3xl md:text-4xl font-semibold tracking-wider">{title}</h2>
            <div className="flex items-end gap-3 md:gap-4">

              <div className="flex flex-col items-start min-w-10">
                <span className="text-[12px] font-bold mb-1">Days</span>
                <span className="text-3xl md:text-4xl font-bold tracking-tight leading-none">{time.days}</span>
              </div>
              
              <div className="flex items-center justify-center h-8 md:h-10 mt-auto">
                <span className="text-[#E07575] text-2xl md:text-3xl font-bold leading-none">:</span>
              </div>
              

              <div className="flex flex-col items-start min-w-10">
                <span className="text-[12px] font-bold mb-1">Hours</span>
                <span className="text-3xl md:text-4xl font-bold tracking-tight leading-none">{time.hours}</span>
              </div>
              
            
              <div className="flex items-center justify-center h-8 md:h-10 mt-auto">
                <span className="text-[#E07575] text-2xl md:text-3xl font-bold leading-none">:</span>
              </div>
              

              <div className="flex flex-col items-start min-w-10">
                <span className="text-[12px] font-bold mb-1">Minutes</span>
                <span className="text-3xl md:text-4xl font-bold tracking-tight leading-none">{time.minutes}</span>
              </div>

              <div className="flex items-center justify-center h-8 md:h-10 mt-auto">
                <span className="text-[#E07575] text-2xl md:text-3xl font-bold leading-none">:</span>
              </div>
              

              <div className="flex flex-col items-start min-w-10">
                <span className="text-[12px] font-bold mb-1">Seconds</span>
                <span className="text-3xl md:text-4xl font-bold tracking-tight leading-none">{time.seconds}</span>
              </div>
            </div>
          </div>

          <div className="flex gap-2">
            <button onClick={() => scroll('left')} className="w-11 h-11 rounded-full bg-[#F5F5F5] flex items-center justify-center hover:bg-gray-200 transition-all active:scale-90">←</button>
            <button onClick={() => scroll('right')} className="w-11 h-11 rounded-full bg-[#F5F5F5] flex items-center justify-center hover:bg-gray-200 transition-all active:scale-90">→</button>
          </div>
        </div>
      </div>

      <div ref={scrollRef} className="flex gap-8 overflow-x-auto no-scrollbar scroll-smooth snap-x pb-6">
        {products.map((product) => (
          <div key={product.id} className="snap-start">
            <ProductCard product={product} />
          </div>
        ))}
      </div>

      <div className="flex justify-center mt-12 border-b border-black/10 pb-14">
        <Link 
          href={`/ViewAll?saleId=${sale.id}`} 
          className="bg-[#DB4444] text-white px-12 py-4 rounded font-medium hover:bg-[#bd3a3a] transition-all"
        >
          View All Products
        </Link>
      </div>
    </section>
  );
}