import { Star, Heart, ShoppingCart } from "lucide-react";
import type { Product } from "../types/product";
import { useCart } from "../context/CartContext";

interface Props {
  product: Product;
  onViewDetails: (product: Product) => void;
}

const ProductCard = ({ product, onViewDetails }: Props) => {
  const { addToCart, toggleWishlist, isWishlisted } = useCart();
  const wishlisted = isWishlisted(product.id);

  return (
    <div className="group relative bg-slate-900 border border-slate-800 rounded-2xl overflow-hidden transition-all duration-300 hover:-translate-y-1.5 hover:border-blue-500/50 hover:shadow-[0_0_30px_rgba(59,130,246,0.15)]">
      {/* Badge */}
      {product.badge && (
        <span className="absolute top-3 left-3 z-10 text-[10px] font-bold uppercase tracking-wider bg-blue-500 text-white px-2.5 py-1 rounded-full">
          {product.badge}
        </span>
      )}

      {/* Wishlist */}
      <button
        onClick={() => toggleWishlist(product)}
        className={`absolute top-3 right-3 z-10 w-8 h-8 rounded-full flex items-center justify-center transition-all duration-200 ${
          wishlisted
            ? "bg-red-500 text-white"
            : "bg-slate-800/80 text-slate-400 opacity-0 group-hover:opacity-100 hover:text-white"
        }`}
        aria-label="Toggle wishlist"
      >
        <Heart size={14} fill={wishlisted ? "currentColor" : "none"} />
      </button>

      {/* Image */}
      <div
        className="overflow-hidden h-48 cursor-pointer"
        onClick={() => onViewDetails(product)}
      >
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
      </div>

      {/* Info */}
      <div className="p-4">
        <h3
          onClick={() => onViewDetails(product)}
          className="font-semibold text-white text-base cursor-pointer hover:text-blue-400 transition-colors leading-tight"
        >
          {product.name}
        </h3>

        <div className="flex items-center gap-1 text-yellow-400 text-sm mt-1.5">
          <Star size={13} fill="currentColor" />
          <span className="text-slate-300 text-xs font-medium">
            {product.rating}
          </span>
          <span className="text-slate-600 text-xs ml-1">
            · {product.category}
          </span>
        </div>

        <div className="flex items-center justify-between mt-3">
          <p className="text-blue-400 font-bold text-xl">
            ₦{product.price.toLocaleString()}
          </p>
        </div>

        <button
          onClick={() => addToCart(product)}
          className="mt-3 w-full flex items-center justify-center gap-2 bg-slate-800 hover:bg-blue-500 border border-slate-700 hover:border-blue-500 text-white text-sm font-medium py-2.5 rounded-xl transition-all duration-200 active:scale-95"
        >
          <ShoppingCart size={15} />
          Add to cart
        </button>
      </div>
    </div>
  );
};

export default ProductCard;
