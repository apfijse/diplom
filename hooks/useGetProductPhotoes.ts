"use client"

import { product_photoes } from "@/lib/interfaces";
import { supabase } from "@/lib/supabase";
import { useEffect, useState } from "react";

interface Request {
    productId: string;
}

export function useGetProductPhotoes({ productId }: Request) {
    // Теперь это объект, поэтому в компоненте будут подсказки через точку
    const [photos, setPhotos] = useState<product_photoes[]>([]);; 
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null); // Добавляем состояние ошибки

    useEffect(() => {
        const fetchPhotos = async () => {
            try {
                setLoading(true);
                const { data, error } = await supabase
                    .from('Product_photos')
                    .select('*')
                    .eq("product_id", productId);

                if (error) {
                    setError(error.message);
                    console.error("Ошибка загрузки продуктов:", error);
                } else {
                    setPhotos(data || []);
                }
            } catch (err) {
                setError("Произошла ошибка при загрузке данных");
                console.error("Ошибка:", err);
            } finally {
                setLoading(false);
            }
        };

        fetchPhotos();
    }, [productId]); 

    return { photos, loading, error };
}