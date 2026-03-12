
"use client";
import Image from "next/image";
import { Product } from "@/lib/interfaces";

interface CartRowProps {
  product: Product;
  quantity: number;
  onQuantityChange: (newQuantity: number) => void;
  onRemove: () => void; 
}

export default function CartRow({ product, quantity, onQuantityChange, onRemove }: CartRowProps) {
  if (!product) return null;

  return (

    <div className="group relative flex justify-between items-center py-5 shadow-sm px-10 rounded-md bg-white transition-all hover:shadow-md">
      
      <div className="flex items-center gap-5 md:w-60">
        <div className="relative">

          <button 
            onClick={onRemove}
            className="absolute -top-2 -left-2 z-10 w-5 h-5 flex items-center justify-center bg-[#DB4444] text-white rounded-full text-[12px] font-bold opacity-0 group-hover:opacity-100 transition-opacity duration-200 shadow-sm"
          >
            ×
          </button>

          <Image 
            src={product.Img_logo} 
            alt={product.name} 
            width={54} 
            height={54} 
            className="object-contain" 
          />
        </div>
  <span className="sm:hidden">
    {product.name.length > 7 ? `${product.name.substring(0, 5)}...` : product.name}
  </span>
  <span className="hidden sm:inline">
    {product.name}
  </span>

      </div>
      
      <span className="text-gray-700">${product.price}</span>

      <div className="border border-gray-400 flex px-3 py-1 gap-3 items-center rounded h-fit">
        <span className="min-w-5 text-center">{quantity}</span>
        <div className="flex flex-col text-[10px] leading-none">
          <button 
            onClick={() => onQuantityChange(quantity + 1)} 
            className="hover:text-[#DB4444] mb-1"
          >
            +
          </button>
          <button 
            onClick={() => onQuantityChange(Math.max(1, quantity - 1))} 
            className="hover:text-[#DB4444]"
          >
            -
          </button>
        </div>
      </div>

      <span className="font-medium w-20 text-right">
        ${(product.price * quantity).toFixed(2)}
      </span>
    </div>
  );
}