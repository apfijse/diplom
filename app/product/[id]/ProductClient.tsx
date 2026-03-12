"use client";

import { useState } from "react";
import StarRating from "@/components/home/productRate/stars";
import { createClient } from "@/utils/supabase/client";
import { Product } from "@/lib/interfaces";
import Image from "next/image";

interface ProductClientProps {
  product: Product;
  avgRating: number;
  reviewsCount: number;
  initialIsFavorited: boolean;
}

export default function ProductClient({ 
  product,
  avgRating, 
  reviewsCount,
  initialIsFavorited,
}: ProductClientProps) {
  const [count, setCount] = useState(0);
  const [isFavorited, setIsFavorited] = useState(initialIsFavorited);
  const supabase = createClient();


  const availableStock = product.product_count || 0;
  const isInStock = availableStock > 0;

  const increeseCount = () => {
    if (count < availableStock) {
      setCount((prev) => prev + 1);
    } else {
      alert(`Доступно только ${availableStock} шт.`);
    }
  };
  
  const decreeseCount = () => {
    if (count > 0) {
      setCount((prev) => prev - 1);
    }
  };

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
        }, { onConflict: 'user_id, product_id' });

      if (error) throw error;

      alert("Спасибо за оценку!");
      window.location.reload();
    } catch (err) {
      alert("Ошибка сохранения");
    }
  };

  const toggleFavorite = async () => {
    try {
      const { data: { session } } = await supabase.auth.getSession();
      if (!session) return alert("Пожалуйста, войдите в систему");

      if (isFavorited) {
        await supabase
          .from('is_favor')
          .delete()
          .eq('user_id', session.user.id)
          .eq('product_id', product.id);
        setIsFavorited(false);
      } else {
        const { error } = await supabase
          .from('is_favor')
          .insert([{ user_id: session.user.id, product_id: product.id }]);
        
        if (error) throw error;
        setIsFavorited(true);
      }
    } catch (err) {
      console.error("Ошибка при работе с избранным:", err);
    }
  };

  const handleBuyNow = async () => {
    try {
      if (count === 0) return alert("Пожалуйста, выберите количество товара");
      
      const { data: { session } } = await supabase.auth.getSession();
      if (!session) return alert("Пожалуйста, войдите в систему");
      const { data: existingItem, error: checkError } = await supabase
        .from('product_cart')
        .select('id')
        .eq('user_id', session.user.id)
        .eq('product_id', product.id)
        .maybeSingle() as {data: string, error: any};
  
      if (checkError) {
        console.error("Ошибка при проверке:", checkError);
        throw checkError;
      }
      if (existingItem) {
        alert("Этот товар уже есть в корзине");
        return; 
      }
      const { error: insertError } = await supabase
        .from('product_cart')
        .insert([{ 
          user_id: session.user.id, 
          product_id: product.id,
          status: "cart", 
          Quantity: count
        }]);
  
      if (insertError) {
        console.error("Ошибка при добавлении:", insertError);
        throw insertError;
      }
      
      alert(`Товар добавлен в корзину!`);
      setCount(0);
  
    } catch (err: any) {
      console.error("Ошибка:", err);
      alert(`Ошибка: ${err?.message || "Не удалось добавить товар в корзину"}`);
    }
  };

  return (
    <div className="flex flex-col justify-between h-full">
      <h1 className="text-2xl font-bold">{product.name}</h1>
      
      <div className="flex justify-between">
        <div className="flex items-center gap-2">
          <StarRating rating={avgRating} onRate={handleRate} />
          <p className="text-[#7D8184]">({reviewsCount} Reviews)</p>
        </div>
        <div className="border"></div>
        

        {isInStock ? (
          <div className="flex items-center gap-2">
            <p className="text-[#00FF66]">In Stock</p>
          </div>
        ) : (
          <p className="text-[#DB4444]">Out of Stock</p>
        )}
      </div>

      <p className="mt-2 text-gray-600 text-2xl">${product.price}</p>
      <p>{product.description}</p>
      
      <div className="my-6 border-b border-black"></div>
      

      <div className="flex justify-between items-center mb-10">
        <div className={`flex border border-black rounded-md ${!isInStock ? 'opacity-50' : ''}`}>
          <button 
            onClick={decreeseCount} 
            disabled={!isInStock}
            className="cursor-pointer w-10 h-10 border-r hover:bg-[#DB4444] rounded-l transition-colors disabled:hover:bg-transparent disabled:opacity-50"
          >
            -
          </button>
          <p className="p-2 min-w-15 text-center">{count}</p>
          <button 
            onClick={increeseCount} 
            disabled={!isInStock}
            className="cursor-pointer w-10 h-10 border-l border-black hover:bg-[#DB4444] rounded-r transition-colors disabled:hover:bg-transparent disabled:opacity-50"
          >
            +
          </button>
        </div>
        
        <button 
          className={`w-full h-10 mx-4 border border-black rounded transition-all cursor-pointer hover:scale-110  ${
            isInStock && count > 0 
              ? 'hover:bg-[#DB4444]' 
              : 'opacity-50 cursor-not-allowed'
          }`} 
          onClick={handleBuyNow}
          disabled={!isInStock || count === 0}
        >
          Buy Now
        </button>

        <button 
          onClick={toggleFavorite}
          className={`cursor-pointer w-25 h-10 flex justify-center items-center border border-black hover:scale-110 rounded transition-all ${
            isFavorited ? 'bg-orange-500' : 'hover:bg-[#DB4444]'
          }`}
        >
          <Image 
            src="/img/icons/carbon--favorite.svg" 
            alt="favor" width={28} height={28}
            className={isFavorited ? "invert" : ""} 
          />
        </button>
      </div>
      
      <div className="space-y-0">
        <div className="flex border-2 border-gray-400 py-6 px-4">
          <Image src="/img/icons/icon-delivery.svg" alt="delivery" width={40} height={40} />
          <div className="flex flex-col pl-4">
            <p>Free Delivery</p>
            <p className="text-xs">Enter your postal code for Delivery Availability</p>
          </div>
        </div>
        <div className="flex border-2 border-gray-400 border-t-0 py-6 px-4 items-center">
          <Image src="/img/icons/Icon-return.svg" alt="return" width={40} height={40} />
          <div className="flex flex-col pl-4">
            <p>Return Delivery</p>
            <p className="text-xs">Free 30 days delivery returns. Details</p>
          </div>
        </div>
      </div>
    </div>
  );
}