import Footer from "@/components/general/Footer";
import Header from "@/components/general/Header";
import FlashSales from "@/components/home/goodes";
import { Product, product_category } from "@/lib/interfaces"; 
import { createClient } from "@/utils/supabase/server"; 
import { redirect } from "next/navigation";


export default async function Favor() {
  const supabase = await createClient(); 

  const { data: { user } } = await supabase.auth.getUser();

  if (!user) {
    redirect("/Login"); 
  }

  let favoriteProducts: Product[] = [];
  let recommendedProducts: Product[] = [];

  try {
    const { data: favorIds,} = await supabase
      .from('is_favor')
      .select('product_id')
      .eq('user_id', user.id);

    if (favorIds && favorIds.length > 0) {
      const productIds = favorIds.map(item => item.product_id);

      const { data: products } = await supabase
        .from('Product')
        .select('*')
        .eq('id', productIds) as { data: Product[] };


      if (products && products.length > 0) {
        favoriteProducts = products;

        const { data: categories } = await supabase
          .from('product_category')
          .select('*')
          .eq('id_product', productIds) as { data: product_category[] };  


        if (categories && categories.length > 0) {
          const uniqueCategories = [...new Set(categories.map(c => c.category))];
  
          const { data: recIds} = await supabase
            .from('product_category')
            .select('*')
            .in('category', uniqueCategories) as { data: product_category[] };

          if (recIds && recIds.length > 0) {
            const allRecIds = recIds.map(item => item.id_product);          
            const uniqueRecIds = [...new Set(allRecIds)];
            const filteredRecIds = uniqueRecIds.filter(id => !productIds.includes(id));

            if (filteredRecIds.length > 0) {
              const { data: recs } = await supabase
                .from('Product')
                .select('*')
                .in('id', filteredRecIds)
                .limit(10) as { data: Product[] };

              if (recs && recs.length > 0) {
                recommendedProducts = recs;
              }
            }
          }
        } else {
          console.log("Нет категорий у избранных товаров");
        }
      }
    }
  } catch (e) {
    console.error("Error in Favor page:", e);
  }



  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <main className="mt-10 mb-20 px-5 md:px-15 xl:px-27.5 flex flex-col gap-10">
        {favoriteProducts.length > 0 ? (
          <FlashSales 
            title={`Wishlist (${favoriteProducts.length})`}
            subtitle="" 
            products={favoriteProducts}
            isWishlist={true}
            variant="wishlist"
            showButton="none"
          />
        ) : (
          <div className="text-center py-10 bg-gray-50 rounded-lg">
            <p className="text-gray-500">У вас пока нет избранных товаров</p>
          </div>
        )}

        {recommendedProducts.length > 0 && (
          <FlashSales 
            title="Just For You" 
            subtitle="Recommended" 
            products={recommendedProducts}
            variant="default"
            showButton="viewAll"
          />
        )}
      </main>
      <Footer />
    </div>
  );
}