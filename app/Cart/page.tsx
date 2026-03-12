"use client";

import { useEffect, useState } from "react";
import Header from "@/components/general/Header";
import Footer from "@/components/general/Footer";
import { createClient } from "@/utils/supabase/client";
import CartRow from "@/components/cart/CartRow";
import CartSummary from "@/components/cart/CartSummary";
import Link from "next/link";
import { updateCartBulk } from "@/components/cart/updateCart";
import { CheckoutItem, Product } from "@/lib/interfaces";

interface couponsResponse {
  percent: number
  state: boolean
}

interface ProductCartResponse {
  Product: Product | null;
  Quantity: number;
}

interface CartItem {
  product: Product;
  quantity: number;
}

export default function CartPage() {
  const supabase = createClient();
  const [items, setItems] = useState<CheckoutItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [isUpdating, setIsUpdating] = useState(false);
  const [couponCode, setCouponCode] = useState("");
  const [discountPercent, setDiscountPercent] = useState(0);
  const [couponError, setCouponError] = useState("");
  

  useEffect(() => {
    async function fetchCart() {
      setLoading(true);
      
      try {
        const { data: { user } } = await supabase.auth.getUser();
        if (!user) {
          setItems([]);
          setLoading(false);
          return;
        }
  
        const { data, error } = await supabase
          .from('product_cart')
          .select(`
            Quantity,
            Product:product_id (*)
          `)
          .eq('user_id', user.id)
          .eq('status', 'cart');

        if (error) {
          console.error("Ошибка:", error);
          setItems([]);
          setLoading(false);
          return;
        }

        if (!data || data.length === 0) {
          setItems([]);
          setLoading(false);
          return;
        }
  

        const cartItems: CartItem[] = data.map((item: any) => ({
          product: item.Product,
          quantity: item.Quantity
        }));
  
        setItems(cartItems);
  
      } catch (err) {
        console.error("Ошибка:", err);
        setItems([]);
      } finally {
        setLoading(false);
      }
    }
  
    fetchCart();
  }, []);

  const handleApplyCoupon = async () => {
    setCouponError("");
    if (!couponCode) return;

    const { data,  } = await supabase
      .from('coupons')
      .select('percent, state')
      .eq('code', couponCode.trim())
      .eq('state', true)
      .single() as {data: couponsResponse};

    if (!data) {
      setDiscountPercent(0);
      setCouponError("Invalid or expired coupon code");
    } else {
      setDiscountPercent(data.percent);
      alert(`Coupon applied! Discount: ${data.percent}%`);
    }
  };

  const handleRemoveItem = async (productId: string) => {
    setItems(prev => prev.filter(i => i.product.id !== productId));
    const { data: { user } } = await supabase.auth.getUser();
    if (user) {
      await supabase
        .from('product_cart')
        .delete()
        .eq('user_id', user.id)
        .eq('product_id', productId);
    }
  };

  const subtotal = items.reduce((acc, item) => acc + (item.product.price * item.quantity), 0);
  const total = subtotal * (1 - discountPercent / 100);

  const handleUpdateCart = async () => {
    setIsUpdating(true);
    try {
      const payload = items.map(i => ({ 
        product_id: i.product.id, 
        quantity: i.quantity 
      }));
      const result = await updateCartBulk(payload);
      if (result.success) {
        alert("Cart updated!");
      }
    } catch (error) {
      console.error(error);
    } finally {
      setIsUpdating(false);
    }
  };

  if (loading) return <div className="p-20 text-center">Loading...</div>;

  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <main className="grow mt-20 mb-40 px-4 md:px-15 xl:px-27.5">
        <span className="text-xl font-semibold uppercase">Cart</span>
        
        <div className="px-10 flex justify-between mt-10 items-center pb-4 shadow-sm py-2 text-gray-500 md:flex">
          <span className="md:w-60">Product</span>
          <span>Price</span>
          <span>Quantity</span>
          <span>Subtotal</span>
        </div>

        <div className="flex flex-col gap-6 mt-6">
          {items.length === 0 ? (
            <div className="text-center py-10">
              <p className="text-gray-500">Your cart is empty</p>
            </div>
          ) : (
            items.map((item) => (
              <CartRow 
                key={item.product.id} 
                product={item.product} 
                quantity={item.quantity} 
                onQuantityChange={(newQ) => {
                  setItems(prev => prev.map(i => 
                    i.product.id === item.product.id ? { ...i, quantity: newQ } : i
                  ));
                }}
                onRemove={() => handleRemoveItem(item.product.id)} 
              />
            ))
          )}
        </div>

        <div className="mt-6 flex w-full justify-between items-center">
          <Link href="/" className="inline-block py-4 px-12 border border-gray-300 rounded hover:bg-gray-50 font-medium transition-colors">
            Return To Shop
          </Link>
          <button 
            onClick={handleUpdateCart}
            disabled={isUpdating || items.length === 0}
            className="inline-block py-4 px-12 border border-black rounded hover:bg-black hover:text-white transition-all disabled:opacity-50"
          >
            {isUpdating ? "Saving..." : "Update Cart"}
          </button>
        </div>

        <div className="mt-20 w-full flex flex-col md:flex-row justify-between items-start gap-10">
          <div className="flex flex-col gap-2 w-full md:w-auto">
            <div className="flex gap-4">
              <input 
                type="text" 
                placeholder="Coupon Code"
                value={couponCode}
                onChange={(e) => setCouponCode(e.target.value)}
                className="py-4 px-6 border border-black rounded w-full md:w-72 outline-none"
              />
              <button 
                onClick={handleApplyCoupon}
                className="py-4 px-12 bg-[#DB4444] text-white rounded hover:bg-red-600 transition-colors whitespace-nowrap"
              >
                Apply Coupon
              </button>
            </div>
            {couponError && <p className="text-red-500 text-sm mt-1">{couponError}</p>}
          </div>
          
          <div className="w-full max-w-md border-2 border-black rounded-md p-6">
            <h3 className="text-xl font-medium mb-6">Cart Total</h3>
            <CartSummary 
              subtotal={subtotal} 
              discountPercent={discountPercent} 
              total={total}
            />
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}