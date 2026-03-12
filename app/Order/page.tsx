import Header from "@/components/general/Header";
import Footer from "@/components/general/Footer";
import { createClient } from "@/utils/supabase/server";
import { redirect } from "next/navigation";
import Image from "next/image";
import Link from "next/link";

interface OrderItem {
  product: {
    id: string;
    name: string;
    Img_logo: string;
    price: number;
  };
  Quantity: number;
  status: 'payed' | 'came';
}

export default async function Orderes() {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();

  if (!user) {
    redirect("/Login");
  }


  const { data: orders, error } = await supabase
  .from('product_cart')
  .select(`
    Quantity,
    status,
    product:Product (
      id,
      name,
      Img_logo,
      price
    )
  `)
  .eq('user_id', user.id)
  .in('status', ['payed', 'came']) as { data: OrderItem[] | null; error: any };

if (error) {
  console.log("Ошибка загрузки заказов:", error.message);
}

const orderItems = orders || [];
  
 
  const getStatusStyle = (status: string) => {
    switch (status) {
      case 'payed':
        return 'text-yellow-600 bg-yellow-100'; 
      case 'came':
        return 'text-green-600 bg-green-100'; 
      default:
        return 'text-gray-600 bg-gray-100';
    }
  };


  const getStatusText = (status: string) => {
    switch (status) {
      case 'payed':
        return 'Оплачено';
      case 'came':
        return 'Доставлено';
      default:
        return status;
    }
  };

  return (
    <div>
      <Header />

      <main className="max-w-7xl mx-auto px-4 py-8">
        <h1 className="text-2xl font-bold mb-8">Мои заказы</h1>

        {orderItems.length === 0 ? (
          <div className="text-center py-12 bg-gray-50 rounded-lg">
            <p className="text-gray-500">У вас пока нет заказов</p>
          </div>
        ) : (
          <div className="space-y-4">
            {orderItems.map((item, index) => (
             <div  className="bg-gray-50 rounded-lg p-4 hover:shadow-md transition-shadow"  key={`${item.product.id}-${index}`}>
              <Link  href={`/product/${item.product.id}`}
 
               
              >

                <div className="flex items-center gap-6">
                  <div className="w-20 h-20 bg-white rounded-lg flex items-center justify-center p-2">
                    <div className="relative w-full h-full">
                      <Image
                        src={item.product.Img_logo}
                        alt={item.product.name}
                        fill
                        className="object-contain"
                      />
                    </div>
                  </div>


                  <div className="flex-1">
                    <h3 className="font-medium text-lg mb-1">
                      {item.product.name}
                    </h3>
                    <p className="text-gray-600 text-sm">
                      Количество: {item.Quantity}
                    </p>
                    <p className="text-gray-600 text-sm">
                      Цена: ${item.product.price}
                    </p>
                  </div>

                  <div className="min-w-[100px] text-right">
                    <span
                      className={`inline-block px-3 py-1 rounded-full text-sm font-medium ${getStatusStyle(
                        item.status
                      )}`}
                    >
                      {getStatusText(item.status)}
                    </span>
                  </div>
                </div>

              </Link>
              </div>
            ))}
          </div>
        )}
      </main>

      <Footer />
    </div>
  );
}