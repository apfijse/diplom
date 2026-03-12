"use client"

import { useState, useEffect } from "react";
import Image from "next/image";
import { createClient } from "@/utils/supabase/client";
import { useSearchParams } from "next/navigation";
import Footer from "@/components/general/Footer";
import Header from "@/components/general/Header";
import CartSummary from "@/components/cart/CartSummary";
import { Product, CheckoutItem, Profile } from "@/lib/interfaces";
import { Profile } from './../../../lib/interfaces';


interface ProfileInfo {
  firstName: string;
  lastName: string;
  companyName: string; 
  streetAddress: string;
  apartment: string;
  city: string;
  phone: string; 
  email: string; 
  saveInfo: boolean;
}

export default function CheckoutPage() {
  const supabase = createClient();
  const searchParams = useSearchParams();
  const [loading, setLoading] = useState(true);
  const [items, setItems] = useState<CheckoutItem[]>([]);
  
  const [couponInput, setCouponInput] = useState(searchParams.get("coupon") || "");
  const [discountPercent, setDiscountPercent] = useState(0);
  const [couponError, setCouponError] = useState(false);

  const [formData, setFormData] = useState<ProfileInfo>({
    firstName: "", 
    lastName: "",
    companyName: "", 
    streetAddress: "",
    apartment: "", 
    city: "", 
    phone: "", 
    email: "", 
    saveInfo: false
  });

  useEffect(() => {
    async function fetchData() {
      const { data: { user } } = await supabase.auth.getUser();
      
      if (user) {
        const { data: profile } = await supabase
          .from("profiles")
          .select("firstName, lastName, phone, streetAddress, town, companyName, apartment, agreement")
          .eq("id", user.id)
          .eq("agreement", true)
          .maybeSingle() as {data: Profile};

        if (!profile) {
          console.error("Ошибка загрузки профиля:");
        }
  
        if (profile) {
          const agreementValue = profile.agreement === true;  
          setFormData(prev => ({
            ...prev,
            firstName: profile.firstName || "",
            lastName: profile.lastName || "",
            email: user.email || "",
            phone: profile.phone || "",
            streetAddress: profile.streetAddress || "", 
            city: profile.town || "",
            companyName: profile.companyName || "",
            apartment: profile.apartment || "",
            saveInfo: agreementValue
          }));
        } else {
          setFormData(prev => ({
            ...prev,
            email: user.email || "",
            saveInfo: false
          }));
        }

        const { data: cartData } = await supabase
          .from('product_cart')
          .select(`
            Quantity,
            Product (
              id,
              name,
              price,
              Img_logo
            )
          `)
          .eq('user_id', user.id)
          .eq('status', 'cart');
  
        if (cartData) {
          const formatted = cartData
            .filter((item): item is any => 
              item.Product !== null && typeof item.Product === 'object'
            )
            .map((item) => ({
              product: item.Product,
              quantity: item.Quantity,
            }));
          setItems(formatted);
        }
      }
      setLoading(false);
    }
  
    fetchData();
  }, [supabase]);

  const checkCoupon = async (code: string) => {
    if (!code.trim()) {
      setDiscountPercent(0);
      return;
    }

    const { data, error } = await supabase
      .from('coupons')
      .select('percent, state')
      .eq('code', code.trim())
      .eq('state', true)
      .maybeSingle();

    if (error || !data) {
      setCouponError(true)
      setDiscountPercent(0);
    } else {
      setCouponError(false)
      setDiscountPercent(data.percent);
    }
  };

  const handleSaveAgreement = async (checked: boolean) => {
    setFormData(prev => ({ ...prev, saveInfo: checked }));
    
    const { data: { user } } = await supabase.auth.getUser();
    if (user) {
      const { error } = await supabase
        .from("profiles")
        .update({ agreement: checked })
        .eq("id", user.id);
      
      if (error) {
        console.error("Ошибка сохранения agreement:", error);
        setFormData(prev => ({ ...prev, saveInfo: !checked }));
      } else {
        console.log(`Agreement saved as: ${checked}`);
      }
    }
  };

  const saveProfileData = async () => {
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) return false;
  
    const { error } = await supabase
      .from("profiles")
      .update({
        firstName: formData.firstName,
        lastName: formData.lastName,
        phone: formData.phone,
        streetAddress: formData.streetAddress,
        town: formData.city,
        companyName: formData.companyName,
        apartment: formData.apartment,
        agreement: formData.saveInfo 
      })
      .eq("id", user.id);
  
    if (error) {
      console.error("Error saving profile:", error);
      return false;
    } else {
      console.log("Profile saved successfully");
      return true;
    }
  };

  const saveAgreementOnly = async (value: boolean) => {
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) return;
    
    const { error } = await supabase
      .from("profiles")
      .update({ agreement: value })
      .eq("id", user.id);
    
    if (error) {
      console.log("Error saving agreement:", error);
    } else {
      console.log(`Agreement saved as: ${value}`);
    }
  };

  const handlePlaceOrder = async () => {
    try {
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) throw new Error("Авторизируйтесь в аккаунт");
  
      if (!formData.firstName || !formData.streetAddress || !formData.city || !formData.phone || !formData.email) {
        alert("Заполните поля доставки");
        return;
      }
  
      if (items.length === 0) {
        alert("Ваша корзина пуста");
        return;
      }
  
      if (formData.saveInfo) {
        await saveProfileData();
      } else {
        await saveAgreementOnly(false);
      }
  
      const { error: updateError } = await supabase
        .from('product_cart')
        .update({ 
          status: 'payed'
        })
        .eq('user_id', user.id)
        .eq('status', 'cart');
  
      if (updateError) {
        console.error("Ошибка при обновлении:", updateError);
        throw updateError;
      }
  
      setItems([]);
      alert("Заказ успешно оплачен");
      
    } catch (error) {
      console.log("Упс, вышла ошибочка:", error);
      alert("Упс, вышла ошибочка");
    } 
  };

  const subtotal = items.reduce((acc, item) => acc + (item.product.price * item.quantity), 0);
  const totalWithDiscount = subtotal * (1 - discountPercent / 100);

  if (loading) return <div className="p-20 text-center font-poppins">Loading...</div>;

  return (
    <div>
      <Header />
      <div className="px-5 md:px-20 py-10 xl:px-40 font-poppins">
        <h1 className="text-3xl font-medium mb-10 tracking-wider">Billing Details</h1>
        
        <div className="flex flex-col lg:flex-row gap-20">
          <div className="flex-1">
            <div className="flex flex-col gap-8 w-full max-w-[480px]">
            <div className="flex flex-col gap-2">
  <span className="text-gray-400 text-sm">First Name*</span>
  <input 
    type="text" 
    value={formData.firstName}
    onChange={(e) => setFormData({...formData, firstName: e.target.value})}
    className="bg-gray-100 p-3 rounded outline-none focus:ring-1 focus:ring-[#DB4444] transition-all w-full"
  />
</div>
      <div className="flex flex-col gap-2">
        <span className="text-gray-400 text-sm">Last Name</span>
        <input 
          type="text" 
          value={formData.lastName}
          onChange={(e) => setFormData({...formData, lastName: e.target.value})}
          className="bg-gray-100 p-3 rounded outline-none focus:ring-1 focus:ring-[#DB4444] transition-all w-full"
        />
      </div>

      <div className="flex flex-col gap-2">
        <span className="text-gray-400 text-sm">Company Name</span>
        <input 
          type="text" 
          value={formData.companyName}
          onChange={(e) => setFormData({...formData, companyName: e.target.value})}
          className="bg-gray-100 p-3 rounded outline-none focus:ring-1 focus:ring-[#DB4444] transition-all w-full"
        />
      </div>

      <div className="flex flex-col gap-2">
        <span className="text-gray-400 text-sm">Street Address*</span>
        <input 
          type="text" 
          value={formData.streetAddress}
          onChange={(e) => setFormData({...formData, streetAddress: e.target.value})}
          className="bg-gray-100 p-3 rounded outline-none focus:ring-1 focus:ring-[#DB4444] transition-all w-full"
        />
      </div>

      <div className="flex flex-col gap-2">
        <span className="text-gray-400 text-sm">Apartment, floor, etc. (optional)</span>
        <input 
          type="text" 
          value={formData.apartment}
          onChange={(e) => setFormData({...formData, apartment: e.target.value})}
          className="bg-gray-100 p-3 rounded outline-none focus:ring-1 focus:ring-[#DB4444] transition-all w-full"
        />
      </div>

      <div className="flex flex-col gap-2">
        <span className="text-gray-400 text-sm">Town/City*</span>
        <input 
          type="text" 
          value={formData.city}
          onChange={(e) => setFormData({...formData, city: e.target.value})}
          className="bg-gray-100 p-3 rounded outline-none focus:ring-1 focus:ring-[#DB4444] transition-all w-full"
        />
      </div>

      <div className="flex flex-col gap-2">
        <span className="text-gray-400 text-sm">Phone Number*</span>
        <input 
          type="text" 
          value={formData.phone}
          onChange={(e) => setFormData({...formData, phone: e.target.value})}
          className="bg-gray-100 p-3 rounded outline-none focus:ring-1 focus:ring-[#DB4444] transition-all w-full"
        />
      </div>

      <div className="flex flex-col gap-2">
        <span className="text-gray-400 text-sm">Email Address*</span>
        <input 
          type="email" 
          value={formData.email}
          onChange={(e) => setFormData({...formData, email: e.target.value})}
          className="bg-gray-100 p-3 rounded outline-none focus:ring-1 focus:ring-[#DB4444] transition-all w-full"
        />
      </div>
              
              <label className="flex items-center gap-3 mt-2 cursor-pointer group">
                <input 
                  type="checkbox" 
                  checked={formData.saveInfo}
                  onChange={(e) => handleSaveAgreement(e.target.checked)}
                  className="w-5 h-5 accent-[#DB4444] cursor-pointer" 
                />
                <span className="text-sm group-hover:text-[#DB4444] transition-colors">
                  Save this information for faster check-out next time
                </span>
              </label>
            </div>
          </div>

          <div className="flex-1 max-w-lg">
            <div className="flex flex-col gap-6 mb-8 max-h-60 overflow-y-auto pr-4 custom-scrollbar">
              {items.length === 0 ? (
                <p className="text-gray-500 text-center py-4">Корзина пуста</p>
              ) : (
                items.map((item) => (
                  <div key={item.product.id} className="flex justify-between items-center">
                    <div className="flex items-center gap-4">
                      <div className="w-14 h-14 relative flex items-center justify-center bg-gray-50 rounded">
                        <Image 
                          src={item.product.Img_logo} 
                          alt={item.product.name} 
                          width={40} 
                          height={40} 
                          className="object-contain" 
                        />
                      </div>
                      <div>
                        <span className="text-sm font-medium block sm:hidden">
                          {item.product.name.length > 7 ? `${item.product.name.substring(0, 7)}...` : item.product.name}
                        </span>
                        <span className="text-sm font-medium hidden sm:block">
                          {item.product.name}
                        </span>
                        {item.quantity > 1 && (
                          <span className="text-xs text-gray-400">x{item.quantity}</span>
                        )}
                      </div>
                    </div>
                    <span className="font-medium">
                      ${(item.product.price * item.quantity).toLocaleString()}
                    </span>
                  </div>
                ))
              )}
            </div>

            <CartSummary 
              subtotal={subtotal} 
              discountPercent={discountPercent} 
              total={totalWithDiscount}
              isCheckout={true} 
            />

            <div className="flex flex-col gap-4 my-6">
              <label className="flex justify-between items-center cursor-pointer group">
                <div className="flex gap-3 items-center">
                  <input type="radio" name="payment" className="accent-black w-5 h-5 cursor-pointer" />
                  <span>Bank</span>
                </div>
                <div className="flex gap-2">
                  <Image src="/img/Banks/Bkash.svg" alt="bkash" width={40} height={30} />
                  <Image src="/img/Banks/Visa.svg" alt="visa" width={40} height={30} />
                  <Image src="/img/Banks/image 31.svg" alt="mastercard" width={40} height={30} />
                  <Image src="/img/Banks/Nagad.svg" alt="nagad" width={40} height={30} />
                </div>
              </label>
              <label className="flex gap-3 items-center cursor-pointer group">
                <input type="radio" name="payment" defaultChecked className="accent-black w-5 h-5 cursor-pointer" />
                <span>Cash on delivery</span>
              </label>
            </div>

            <div className="flex flex-col gap-2 mb-8">
              <div className="flex gap-4">
                <input 
                  value={couponInput}
                  onChange={(e) => setCouponInput(e.target.value)}
                  placeholder="Coupon Code" 
                  className="border border-black p-3 flex-1 rounded outline-none focus:border-[#DB4444]"
                />
                <button 
                  onClick={() => checkCoupon(couponInput)}
                  className="bg-[#DB4444] text-white px-10 py-3 rounded cursor-pointer hover:bg-red-600 transition-all"
                >
                  Apply
                </button>
              </div>
              {couponError ? <span className="text-red-500">не верный купон</span> : <div></div>} 
            </div>

            <button 
              onClick={handlePlaceOrder}
              disabled={items.length === 0}
              className="bg-[#DB4444] text-white w-full md:w-auto px-12 py-4 rounded font-medium hover:bg-red-600 active:scale-95 transition-all shadow-md disabled:opacity-50 disabled:cursor-not-allowed"
            >
              Place Order
            </button>
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
}