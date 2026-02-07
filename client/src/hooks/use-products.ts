import { useQuery } from "@tanstack/react-query";
import { api, buildUrl } from "@shared/routes";
import { z } from "zod";

// Helper to infer types from the API definition
type ProductListResponse = z.infer<typeof api.products.list.responses[200]>;
type ProductResponse = z.infer<typeof api.products.get.responses[200]>;

export function useProducts(category?: 'laptop' | 'accessory') {
  return useQuery({
    queryKey: [api.products.list.path, category],
    queryFn: async () => {
      // Build URL with query params
      const url = category 
        ? `${api.products.list.path}?category=${category}` 
        : api.products.list.path;
        
      const res = await fetch(url, { credentials: "include" });
      if (!res.ok) throw new Error("Failed to fetch products");
      
      const data = await res.json();
      return api.products.list.responses[200].parse(data);
    },
  });
}

export function useProduct(id: number) {
  return useQuery({
    queryKey: [api.products.get.path, id],
    queryFn: async () => {
      const url = buildUrl(api.products.get.path, { id });
      const res = await fetch(url, { credentials: "include" });
      
      if (res.status === 404) return null;
      if (!res.ok) throw new Error("Failed to fetch product");
      
      const data = await res.json();
      return api.products.get.responses[200].parse(data);
    },
  });
}
