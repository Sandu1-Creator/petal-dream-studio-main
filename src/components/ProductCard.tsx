import { Product } from "@/data/products";
import { Button } from "@/components/ui/button";
import { MessageCircle } from "lucide-react";

const ProductCard = ({ product }: { product: Product }) => (
  <div className="card-dreamy overflow-hidden group h-full flex flex-col image-shadow-spotlight">
    <div className="aspect-[3/4] overflow-hidden flex-shrink-0 product-image-container product-image-hover">
      <img
        src={product.image}
        alt={product.name}
        className="product-image"
        loading="lazy"
      />
    </div>
    <div className="p-5 md:p-6 flex-grow flex flex-col justify-between">
      <div>
        <h3 className="font-heading text-base md:text-lg font-semibold mb-1">{product.name}</h3>
        {product.customizable && (
          <span className="text-xs text-muted-foreground italic">Custom available</span>
        )}
        <p className="font-body font-semibold text-lg mt-2">Rs. {product.price.toLocaleString()}</p>
      </div>
      <a
        href={`https://wa.me/94705253198?text=${encodeURIComponent(`Hi! I'd like to order: ${product.name} (Rs. ${product.price})`)}`}
        target="_blank"
        rel="noopener noreferrer"
        className="mt-4 block"
      >
        <Button variant="whatsapp" size="sm" className="w-full">
          <MessageCircle size={16} /> Order Now
        </Button>
      </a>
    </div>
  </div>
);

export default ProductCard;
