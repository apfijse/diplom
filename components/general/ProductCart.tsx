"use client";

import React, { useState, useEffect } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { useGetProductReviews } from "@/hooks/useGetReviews"; 
import { createClient } from "@/utils/supabase/client";
import { Product } from '@/lib/interfaces';
import StarRating from '@/components/home/productRate/stars';

interface ProductCardProps {
  product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
  const supabase = createClient();

  if (!product || !product.id) {
    console.error("ProductCard: product is undefined or missing id", product);
    return null;
  }

  const { reviews, refetchReviews } = useGetProductReviews(product.id);
  const [isFavorited, setIsFavorited] = useState(false);
  const [discountPercent, setDiscountPercent] = useState<number | null>(null);

  const reviewsCount = reviews?.length || 0;
  const avgRating = reviewsCount > 0 
    ? reviews.reduce((acc, item) => acc + item.rate, 0) / reviewsCount 
    : 0;

  const handleRate = async (rateValue: number) => {
    try {
      const { data: { session } } = await supabase.auth.getSession();
      if (!session) return alert("Войдите в систему");

      const { error } = await supabase
        .from('Review')
        .upsert({ 
          user_id: session.user.id, 
          product_id: product.id, 
          rate: rateValue
        }, { 
          onConflict: 'user_id, product_id',
          ignoreDuplicates: false 
        });

      if (error) throw error;

      await refetchReviews(); 
      alert("Спасибо за оценку!");
      
    } catch (err) {
      console.log("Ошибка сохранения:", err);
      alert("Ошибка сохранения");
    }
  };

  useEffect(() => {
    const checkStatusAndDiscount = async () => {
      const now = new Date().toISOString();

      const { data: discountData } = await supabase
        .from('product_sale')
        .select(`
          percent,
          Sale!inner (
            end_date,
            created_at
          )
        `)
        .eq('product_id', product.id)
        .lte('Sale.created_at', now)
        .gte('Sale.end_date', now)
        .maybeSingle();

      if (discountData) {
        setDiscountPercent(discountData.percent);
      }

      const { data: { session } } = await supabase.auth.getSession();
      if (session) {
        const { data } = await supabase
          .from('is_favor')
          .select('id')
          .eq('user_id', session.user.id)
          .eq('product_id', product.id)
          .maybeSingle();

        if (data) setIsFavorited(true);
      }
    };

    checkStatusAndDiscount();
  }, [product.id, supabase]);

  const toggleFavorite = async () => {
    const { data: { session } } = await supabase.auth.getSession();
    if (!session) return alert("Войдите в систему");

    try {
      if (isFavorited) {
        const { error } = await supabase
          .from('is_favor')
          .delete()
          .eq('user_id', session.user.id)
          .eq('product_id', product.id);

        if (!error) setIsFavorited(false);
      } else {
        const { error } = await supabase
          .from('is_favor')
          .insert([{ user_id: session.user.id, product_id: product.id }]);

        if (!error) setIsFavorited(true);
      }
    } catch (err) {
      console.error("упс, товар не смог добавиться в избранные");
    }
  };

  const hasDiscount = discountPercent !== null;
  const newPrice = hasDiscount 
    ? (product.price * (1 - discountPercent / 100)).toFixed(2) 
    : product.price;

  return (
    <div className="min-w-[270px] snap-start">
      <div className="relative h-[250px] bg-[#F5F5F5] rounded group flex items-center justify-center overflow-hidden hover:scale-105 transition-transform duration-300">
        {hasDiscount && (
          <div className="absolute top-3 left-3 z-10 px-3 py-1 rounded bg-[#DB4444] text-white text-xs font-medium">
            -{discountPercent}%
          </div>
        )}
        <button 
          onClick={toggleFavorite}
          className={`rounded-full p-1 right-4 top-4 absolute text-white hover:scale-120 transition-all duration-300 opacity-80 ${
            isFavorited ? 'bg-[#DB4444]' : 'bg-gray-500'
          }`}
        >
          <Image 
            src="/img/icons/carbon--favorite.svg" 
            alt="favor" 
            width={28} 
            height={28}
            className="invert"
          />
        </button>
        
        <Image 
          src={product.Img_logo} 
          alt={product.name} 
          width={170} 
          height={150} 
          className="object-contain"
          unoptimized
        />
        
        <div className='w-full text-center transition-all duration-500 translate-y-10 group-hover:translate-y-0 bg-black py-2 opacity-0 group-hover:opacity-100 absolute bottom-0'>
          <Link href={`/product/${product.id}`} className='text-white block w-full uppercase text-xs font-medium'>
            view details
          </Link>
        </div>
      </div>

      <div className="mt-4 flex flex-col gap-2">
        <h3 className="truncate">{product.name}</h3>
        
        <div className="flex items-center gap-3">
          <span className="text-[#DB4444]">${newPrice}</span>
          {hasDiscount && (
            <span className="text-black/50 line-through text-base">
              ${product.price}
            </span>
          )}
        </div>
        
        <div className="flex items-center gap-2">
          <StarRating 
            rating={avgRating} 
            onRate={handleRate} 
          />
          <span className="text-[#7D8184]">({reviewsCount})</span>
        </div>
      </div>
    </div>
  );
}