import Link from "next/link";

interface CartSummaryProps {
  subtotal: number;
  discountPercent: number;
  total: number;
  isCheckout?: boolean; 
}

export default function CartSummary({ subtotal, discountPercent, total, isCheckout = false }: CartSummaryProps) {
  return (
    <div className="flex flex-col mt-12 ">

      <div className="flex justify-between border-b border-black/10 pb-4 mb-4">
        <span>Subtotal:</span>
        <span className="font-medium">${subtotal}</span>
      </div>

      <div className="flex justify-between border-b border-black/10 pb-4 mb-4">
        <span>Shipping:</span>
        <span className="font-medium">-{discountPercent}%</span>
      </div>



      <div className="flex justify-between text-lg font-medium mb-6">
        <span>Total:</span>
        <span>${total.toFixed(2)}</span>
      </div>

      {!isCheckout && (
        <Link href="/Cart/Checkout" className="block w-full">
          <button className="w-full py-4 bg-[#DB4444] text-white rounded-md font-medium hover:bg-red-600 cursor-pointer transition-colors active:scale-95">
            Process to checkout
          </button>
        </Link>
      )}
    </div>
  );
}