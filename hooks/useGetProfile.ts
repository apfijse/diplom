
import { Profile } from "@/lib/interfaces";
import { supabase } from "@/lib/supabase";


export async function getProfileById( userId: string) {
  const { data, error } = await supabase
    .from("profiles")
    .select("*")
    .eq("id", userId)
    .single<Profile>();

  if (error) {
    console.error("Ошибка при получении профиля:", error.message);
    return { data: null, error };
  }

  return { data, error: null };
}