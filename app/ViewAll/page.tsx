import { createClient } from "@/utils/supabase/server";
import ProductCard from "@/components/general/ProductCart";
import Header from "@/components/general/Header";
import Footer from "@/components/general/Footer";
import { Product } from "@/lib/interfaces";

interface IsFavorResponse {
  product_id: string;
};

export default async function ViewAllPage({
  searchParams,
}: {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}) {
  const supabase = await createClient();
  const params = await searchParams;
  
  const filter = params.filter;
  const rawCategory = params.category;
  const saleId = params.saleId;


  let query = supabase
    .from('Product')
    .select(`
      *,
      product_category!inner(category)
    `);

  if (saleId) {
    query = supabase
      .from('Product')
      .select(`
        *,
        product_category!inner(category),
        product_sale!inner(sale_id)
      `)
      .eq('product_sale.sale_id', saleId) ;
  } else if (filter === 'best-selling') { //если был совершен переход с ссылки акции
    query = query
      .order('created_at', { ascending: false })
      .limit(20);
  } else if (filter === 'new-arrivals') { //если был совершен переход с ссылки новые товары
    const thirtyDaysAgo = new Date();
    thirtyDaysAgo.setDate(thirtyDaysAgo.getDate() - 30);
    query = query
      .gte('created_at', thirtyDaysAgo.toISOString())
      .order('created_at', { ascending: false });
  } else if (rawCategory) { // если был совершен переход с ссылки тега
    const categorySearch = typeof rawCategory === 'string' ? rawCategory : '';
    query = query.eq('product_category.category', categorySearch);
  }



  const [productsRes, sessionRes] = await Promise.all([
    query,
    supabase.auth.getSession()
  ]);

  const products = (productsRes.data as Product[]) || [];
  const session = sessionRes.data?.session;

  let favoriteIds: string[] = [];
  if (session) {
    const { data: favors } = await supabase
      .from('is_favor')
      .select('product_id')
      .eq('user_id', session.user.id) as {data: IsFavorResponse[] | null };
    
    favoriteIds = favors?.map(f => String(f.product_id)) || [];
  }

  const displayCategory = typeof rawCategory === 'string' 
    ? rawCategory.charAt(0).toUpperCase() + rawCategory.slice(1) 
    : '';

  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      
      <main className="flex grow max-w-[1170px] mx-auto px-4 py-12 w-full flex-col">
        <div className="flex items-center gap-4 mb-10">
          <div className="w-5 h-10 bg-[#DB4444] rounded-sm" />
          <h1 className="text-2xl font-semibold tracking-wide uppercase">
            {saleId 
              ? 'Flash Sale Products' 
              : filter === 'best-selling' 
                ? 'Best Selling Products'
                : filter === 'new-arrivals'
                  ? 'New Arrivals'
                  : rawCategory 
                    ? `Category: ${displayCategory}` 
                    : 'All Products'}
          </h1>
        </div>

        {products.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-x-8 gap-y-12">
            {products.map((product) => (
              <ProductCard 
                key={product.id} 
                product={product} 
              />
            ))}
          </div>
        ) : (
          <div className="flex flex-col items-center justify-center py-20 text-center">
            <p className="text-gray-500 text-lg">No products found in this section.</p>
          </div>
        )}
      </main>

      <Footer />
    </div>
  );
}