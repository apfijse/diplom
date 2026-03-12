"use client";

import React, { useRef, useState, useTransition } from 'react';
import { Product } from '@/lib/interfaces';
import ProductCard from '../general/ProductCart';
import Link from 'next/link';
import { moveAllToCart } from "@/hooks/addToCart"; 

interface FlashSalesProps {
  products: Product[];
  isWishlist?: boolean;
  title: string;
  subtitle: string;
  showButton?: 'viewAll' | 'none';
  variant?: 'default' | 'wishlist';
}

export default function FlashSales({ 
  products, 
  isWishlist = false,
  title,
  subtitle,
  showButton = 'none',
  variant = 'default'
}: FlashSalesProps) {
  const scrollRef = useRef<HTMLDivElement>(null);
  const [isPending, startTransition] = useTransition();

  const handleMoveAllToCart = () => {
    const ids = products.map(p => String(p.id));
    
    startTransition(async () => {
      const result = await moveAllToCart(ids);
      if (result?.success) {
        alert("Товары добавлены в корзину!");
      } else if (result?.error) {
        alert("Ошибка: " + result.error);
      }
    });
  };

  const scroll = (direction: 'left' | 'right') => {
    if (scrollRef.current) {
      const scrollAmount = 300;
      scrollRef.current.scrollBy({
        left: direction === 'left' ? -scrollAmount : scrollAmount,
        behavior: 'smooth',
      });
    }
  };

  const validProducts = products.filter(p => p !== null && p !== undefined);

  if (validProducts.length === 0) {
    return null;
  }

  return (
    <section className="w-full py-2">
      <div className="flex items-center justify-between mb-8">
        <div className="flex flex-col gap-4">
          {variant === 'default' && (
            <div className="flex items-center gap-4">
              <div className="w-5 h-10 bg-[#DB4444] rounded" />
              <span className="text-[#DB4444] font-bold text-sm">{subtitle}</span>
            </div>
          )}
          <h2 className="text-xl md:text-2xl font-medium">
            {title}
          </h2>
        </div>
        
        <div className="flex items-center gap-4">
          {variant === 'wishlist' && (
            <button 
              onClick={handleMoveAllToCart}
              disabled={isPending || validProducts.length === 0}
              className="border border-black/50 px-4 py-2 md:px-12 md:py-4 rounded font-medium hover:bg-black hover:text-white transition-all active:scale-95 disabled:opacity-50"
            >
              {isPending ? "Adding..." : "Move All To Bag"}
            </button>
          )}

          <div className="flex gap-2">
            <button 
              onClick={() => scroll('left')} 
              className="w-11 h-11 rounded-full bg-[#F5F5F5] flex items-center justify-center hover:bg-gray-200 transition-all active:scale-90"
            >
              ←
            </button>
            <button 
              onClick={() => scroll('right')} 
              className="w-11 h-11 rounded-full bg-[#F5F5F5] flex items-center justify-center hover:bg-gray-200 transition-all active:scale-90"
            >
              →
            </button>
          </div>
        </div>
      </div>

      <div 
        ref={scrollRef}
        className="flex gap-8 overflow-x-auto no-scrollbar scroll-smooth snap-x pb-6"
      >
        {validProducts.map((product) => (
          <div key={product.id} className="snap-start">
            <ProductCard 
              product={product} 
            />
          </div>
        ))}
      </div>

      {showButton === 'viewAll' && (
        <div className="flex justify-center mt-8">
          <Link 
            href="/ViewAll" 
            className="bg-[#DB4444] text-white px-12 py-4 rounded font-medium hover:bg-[#bd3a3a] transition-all active:scale-95"
          >
            See All
          </Link>
        </div>
      )}
    </section>
  );
}