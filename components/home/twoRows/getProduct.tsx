import { createClient } from "@/utils/supabase/server";
import ProductTwoRow from "./ProductTwoRowsClient";
import { Product } from "@/lib/interfaces";

export default async function Products() {
  const supabase = await createClient();
  

  const { data: productsData } = await supabase
    .from('Product')
    .select('*')
    .limit(20) as {data: Product[]}; 


  let favoritedIds: string[] = [];
  const { data: { session } } = await supabase.auth.getSession();
  
  if (session) {
    const { data: favorites } = await supabase
      .from('is_favor')
      .select('product_id')
      .eq('user_id', session.user.id);
    
    if (favorites) {
      favoritedIds = favorites.map(f => String(f.product_id));
    }
  }

  const products = productsData || [];

  return (
    <ProductTwoRow 
      title="Explore Our Products"
      subtitle="Our Products"
      products={products}
      favoritedIds={favoritedIds}
    />
  );
}