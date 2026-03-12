"use server";
import { createClient } from "@/utils/supabase/server";

export async function updateCartBulk(items: { product_id: string; quantity: number }[]) {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();

  if (!user) return { success: false };

  for (const item of items) {
    const { error } = await supabase
      .from('product_cart')
      .update({ Quantity: item.quantity })
      .eq('user_id', user.id)
      .eq('product_id', item.product_id); 
    
    if (error) console.error("Update error:", error);
  }

  return { success: true };
}