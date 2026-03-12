"use server"
import { createClient } from "@/utils/supabase/server";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";

export async function moveAllToCart(productIds: string[]) {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();

  if (!user || productIds.length === 0) 
    return { error: "упс не получилось получить данные пользователя" };


  const itemsToInsert = productIds.map(id => ({
    user_id: user.id,
    product_id: id,
    status: "cart",
    Quantity: 1 
  }));

  const { error } = await supabase
    .from('product_cart')
    .upsert(itemsToInsert, { 
      onConflict: 'user_id, product_id', 
      ignoreDuplicates: true 
    });

  if (error) {
    console.error("усп что то пошло не так:", error);
    return { error: error.message };
  }

 
  return { success: true };
}