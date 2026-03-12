"use client"
import { useTransition } from "react";
import { moveAllToCart } from "@/hooks/addToCart";

export default function MoveToCartButton({ productIds }: { productIds: string[] }) {
  const [isPending, startTransition] = useTransition();

  const handleMove = () => {
    startTransition(async () => {
      await moveAllToCart(productIds); 
      alert("Items added to cart!");
    });
  };

  return (
    <button 
      onClick={handleMove}
      disabled={isPending || productIds.length === 0}
      className="px-6 py-3 border border-gray-300 rounded hover:bg-black hover:text-white transition-colors disabled:opacity-50"
    >
      {isPending ? "Moving..." : "Move All To Bag"}
    </button>
  );
}