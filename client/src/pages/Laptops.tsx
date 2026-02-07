import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { FloatingWhatsApp } from "@/components/FloatingWhatsApp";
import { ProductCard } from "@/components/ProductCard";
import { useProducts } from "@/hooks/use-products";
import { Skeleton } from "@/components/ui/skeleton";

export default function Laptops() {
  const { data: products, isLoading } = useProducts('laptop');

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      <div className="pt-32 pb-12 bg-secondary/30">
        <div className="container-width text-center">
          <h1 className="text-4xl md:text-5xl font-display font-bold mb-4">Refurbished Laptops</h1>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            High-performance laptops from top brands like Dell, HP, Lenovo, and Apple. 
            Tested, certified, and ready for action.
          </p>
        </div>
      </div>

      <div className="container-width py-16">
        {isLoading ? (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
            {[1, 2, 3, 4, 5, 6, 7, 8].map((i) => (
              <div key={i} className="flex flex-col space-y-4">
                <Skeleton className="h-[200px] w-full rounded-2xl" />
                <Skeleton className="h-6 w-3/4" />
                <Skeleton className="h-4 w-full" />
                <Skeleton className="h-4 w-full" />
                <div className="flex justify-between pt-4">
                  <Skeleton className="h-8 w-20" />
                  <Skeleton className="h-10 w-24 rounded-xl" />
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
            {products?.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
            
            {products?.length === 0 && (
              <div className="col-span-full text-center py-20">
                <h3 className="text-xl font-semibold text-muted-foreground">No laptops found at the moment.</h3>
                <p className="mt-2">Check back soon for new stock!</p>
              </div>
            )}
          </div>
        )}
      </div>

      <Footer />
      <FloatingWhatsApp />
    </div>
  );
}
