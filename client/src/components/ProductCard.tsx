import { Product } from "@shared/schema";
import { motion } from "framer-motion";
import { MessageCircle, Check, Cpu, HardDrive, Zap } from "lucide-react";
import { Button } from "@/components/ui/button";

interface ProductCardProps {
  product: Product;
}

export function ProductCard({ product }: ProductCardProps) {
  const specs = product.specs || [];
  
  const handleWhatsApp = () => {
    const text = `Hi, I'm interested in the ${product.name} (Ref: ${product.id}). Is it available?`;
    window.open(`https://wa.me/918950897636?text=${encodeURIComponent(text)}`, '_blank');
  };

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="group bg-white rounded-3xl overflow-hidden border border-gray-100 shadow-xl shadow-gray-200/50 hover:shadow-2xl hover:shadow-primary/5 hover:-translate-y-1 transition-all duration-500 flex flex-col h-full"
    >
      {/* Image Container */}
      <div className="relative aspect-[4/3] overflow-hidden bg-secondary/30">
        <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-10" />
        
        {/* Placeholder image logic if real one fails or is missing */}
        <img 
          src={product.image} 
          alt={product.name}
          className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700 ease-in-out"
          onError={(e) => {
            // Fallback
            e.currentTarget.src = product.category === 'laptop' 
              ? 'https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=800&q=80'
              : 'https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=800&q=80';
          }}
        />
        
        <div className="absolute top-4 right-4 z-20">
          <span className="px-3 py-1 bg-white/90 backdrop-blur text-xs font-bold text-foreground rounded-full shadow-sm border border-white/50 uppercase tracking-wide">
            {product.category}
          </span>
        </div>
      </div>

      {/* Content */}
      <div className="p-6 flex flex-col flex-grow">
        <div className="mb-4">
          <h3 className="font-display font-bold text-xl text-foreground group-hover:text-primary transition-colors">
            {product.name}
          </h3>
          <p className="text-sm text-muted-foreground mt-2 line-clamp-2">
            {product.description}
          </p>
        </div>

        {/* Specs Grid */}
        <div className="grid grid-cols-2 gap-2 mb-6">
          {specs.slice(0, 4).map((spec, i) => (
            <div key={i} className="flex items-center gap-2 text-xs text-gray-600 bg-secondary/50 px-2 py-1.5 rounded-md">
              <Check className="w-3 h-3 text-primary flex-shrink-0" />
              <span className="truncate">{spec}</span>
            </div>
          ))}
        </div>

        <div className="mt-auto pt-6 border-t border-gray-100 flex items-center justify-between gap-4">
          <div className="flex flex-col">
            <span className="text-xs text-muted-foreground font-medium uppercase tracking-wider">Price</span>
            <span className="text-2xl font-display font-bold text-primary">
              ₹{product.price.toLocaleString('en-IN')}
            </span>
          </div>

          <Button 
            onClick={handleWhatsApp}
            className="rounded-xl bg-[#25D366] hover:bg-[#20bd5a] text-white shadow-lg shadow-[#25D366]/20 flex items-center gap-2"
          >
            <MessageCircle className="w-4 h-4" />
            <span className="hidden sm:inline">Enquire</span>
          </Button>
        </div>
      </div>
    </motion.div>
  );
}
