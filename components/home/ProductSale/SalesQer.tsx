import { createClient } from "@/utils/supabase/server";
import FlashSalesCountdown from "./Sales";
import { Product, Sale } from "@/lib/interfaces";

export default async function BestSale() {
  const supabase = await createClient(); 
  
  let products: Product[] = [];
  let saleData: Sale | null = null;

  try {
    const now = new Date().toISOString();

    const { data: currentSale, error: saleError } = await supabase
      .from('Sale')
      .select('id, name, created_at, end_date, description')
      .lte('created_at', now)  
      .gte('end_date', now)   
      .order('end_date', { ascending: true })
      .maybeSingle();  
    
    if (saleError) {
      console.error("Ошибка при получении акции:", saleError);
      return (
        <div className="text-center py-10">
          <p>Ошибка при загрузке акции</p>
        </div>
      );
    }
    
    if (!currentSale) {
      console.log("Нет активных акций");
      return (
        <div className="text-center py-10">
          <p>Нет активных акций</p>
        </div>
      );
    }
    
    saleData = currentSale as Sale;

    const { data: relations, error: relError } = await supabase
      .from('product_sale')
      .select('product_id')
      .eq('sale_id', currentSale.id);
    
    if (relError) {
      console.error("Ошибка при получении связей:", relError);
      return (
        <div className="text-center py-10">
          <p>Ошибка при загрузке товаров акции</p>
        </div>
      );
    }
    
    if (!relations || relations.length === 0) {
      console.log("Нет товаров в этой акции");
      return (
        <div className="text-center py-10">
          <p>Нет товаров в акции</p>
        </div>
      );
    }

    const productIds = relations.map(rel => rel.product_id);
    
    const { data: productsData, error: productsError } = await supabase
      .from('Product')
      .select('*')
      .in('id', productIds);
    
    if (productsError && Object.keys(productsError).length > 0) {
      console.error("Ошибка при получении товаров:", productsError);
      return (
        <div className="text-center py-10">
          <p>Ошибка при загрузке товаров</p>
        </div>
      );
    }
    

    products = productsData || [];
    
  } catch (e) {
    console.error("Критическая ошибка компонента:", e);
    return (
      <div className="text-center py-10">
        <p>Произошла ошибка при загрузке данных</p>
      </div>
    );
  }

  if (!saleData) {
    return (
      <div className="text-center py-10">
        <p>Акция не найдена</p>
      </div>
    );
  }

  return (
    <FlashSalesCountdown 
      title="Flash Sales" 
      subtitle="Today's" 
      products={products} 
      sale={saleData} 
    />
  );
}