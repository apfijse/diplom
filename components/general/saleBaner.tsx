"use client";

import { useEffect, useState } from "react";
import { createClient } from "@/utils/supabase/client";
import Link from "next/link";


interface SaleData {
  id: string;
  description: string;
}

export default function SaleBanner() {
  const supabase = createClient();
  const [activeSale, setActiveSale] = useState<SaleData | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchActiveSale = async () => {
      setLoading(true);
      const now = new Date().toISOString();
  
      const { data, error } = await supabase
        .from("Sale")
        .select("id, description") 
        .lte("created_at", now) 
        .gte("end_date", now)
        .order('created_at', { ascending: false }) 
        .maybeSingle();
  
      if (error) {
        console.log("Ошибка запроса:", error.message);
      } else if (data) {
        setActiveSale(data as SaleData);
      }
      
      setLoading(false);
    };
  
    fetchActiveSale();
  }, [supabase]);


  if (loading || !activeSale) return null;

  return (
    <div className="w-full bg-black text-white py-3 px-4 text-sm">
      <div className="max-w-[1170px] mx-auto flex justify-center items-center gap-2">
        <p className="font-normal text-[14px]">
          {activeSale.description}
        </p>

        <Link 
          href={`/ViewAll?saleId=${activeSale.id}`} 
          className="font-semibold underline underline-offset-4 hover:text-[#DB4444] transition-colors ml-2"
        >
          ShopNow
        </Link>
      </div>
    </div>
  );
}