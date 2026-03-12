import { createClient } from "@/utils/supabase/server";
import FlashSales from "./goodes";

export default async function BestMounth() {
    const supabase = await createClient(); 
    const monthAgo = new Date();
    monthAgo.setDate(monthAgo.getDate() - 30);
    const dateLimit = monthAgo.toISOString();
  
    let products = [];
  
    try {
      const { data, error } = await supabase
        .from('Product')
        .select('*')
        .gte('created_at', dateLimit) 
        .order('avg_rating', { ascending: false })
        .limit(10);
  
      if (error) {
        console.error("Ошибка Supabase:", error.message);
      } else {
        products = data || [];
      }
    } catch (e) {
      console.error("Критическая ошибка компонента:", e);
    }
  
    return (
      <FlashSales 
  title="Flash Sales" 
  subtitle="Today's" 
  products={products} 
  showButton="viewAll" 
/>
    );
  }