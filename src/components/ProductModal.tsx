import {
  X,
  Star,
  ShoppingCart,
  Heart,
  Check,
  Shield,
  Truck,
} from "lucide-react";
import type { Product } from "../types/product";
import { useCart } from "../context/CartContext";
import { useState, useEffect } from "react";

interface Props {
  product: Product | null;
  onClose: () => void;
}

const ProductModal = ({ product, onClose }: Props) => {
  const { addToCart, toggleWishlist, isWishlisted } = useCart();
  const [added, setAdded] = useState(false);

  useEffect(() => {
    if (!product) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [product, onClose]);

  if (!product) return null;
  const wishlisted = isWishlisted(product.id);

  const handleAddToCart = () => {
    addToCart(product);
    setAdded(true);
    setTimeout(() => setAdded(false), 2000);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm"
      onClick={(e) => e.target === e.currentTarget && onClose()}
    >
      <div className="relative bg-slate-900 border border-slate-700 rounded-2xl w-full max-w-2xl max-h-[90vh] overflow-y-auto shadow-2xl">
        {/* Close */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-10 w-8 h-8 rounded-full bg-slate-800 hover:bg-slate-700 text-slate-400 hover:text-white flex items-center justify-center transition"
        >
          <X size={15} />
        </button>

        <div className="md:flex">
          {/* Image */}
          <div className="md:w-1/2 relative">
            {product.badge && (
              <span className="absolute top-4 left-4 z-10 text-[10px] font-bold uppercase tracking-wider bg-blue-500 text-white px-2.5 py-1 rounded-full">
                {product.badge}
              </span>
            )}
            <img
              src={product.image}
              alt={product.name}
              className="w-full h-64 md:h-full object-cover rounded-t-2xl md:rounded-l-2xl md:rounded-tr-none"
            />
          </div>

          {/* Details */}
          <div className="md:w-1/2 p-6 flex flex-col">
            <span className="text-xs text-blue-400 font-medium uppercase tracking-wider mb-1">
              {product.category}
            </span>
            <h2 className="text-2xl font-bold text-white mb-2">
              {product.name}
            </h2>

            <div className="flex items-center gap-2 mb-4">
              <div className="flex text-yellow-400">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    size={14}
                    fill={
                      i < Math.round(product.rating) ? "currentColor" : "none"
                    }
                  />
                ))}
              </div>
              <span className="text-slate-400 text-sm">
                {product.rating} rating
              </span>
            </div>

            <p className="text-slate-400 text-sm leading-relaxed mb-5">
              {product.description}
            </p>

            {/* Specs */}
            <div className="mb-5">
              <h4 className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-2">
                Specs
              </h4>
              <ul className="space-y-1.5">
                {product.specs.map((spec) => (
                  <li
                    key={spec}
                    className="flex items-center gap-2 text-sm text-slate-300"
                  >
                    <Check size={13} className="text-blue-400 shrink-0" />
                    {spec}
                  </li>
                ))}
              </ul>
            </div>

            {/* Trust badges */}
            <div className="flex gap-4 mb-5 text-xs text-slate-500">
              <span className="flex items-center gap-1">
                <Truck size={13} className="text-green-400" /> Fast delivery
              </span>
              <span className="flex items-center gap-1">
                <Shield size={13} className="text-blue-400" /> 1-year warranty
              </span>
            </div>

            <div className="mt-auto">
              <p className="text-3xl font-extrabold text-white mb-4">
                ₦{product.price.toLocaleString()}
              </p>

              <div className="flex gap-3">
                <button
                  onClick={handleAddToCart}
                  className={`flex-1 flex items-center justify-center gap-2 py-3 rounded-xl font-semibold text-sm transition-all duration-200 active:scale-95 ${
                    added
                      ? "bg-green-500 text-white"
                      : "bg-blue-500 hover:bg-blue-600 text-white"
                  }`}
                >
                  {added ? <Check size={16} /> : <ShoppingCart size={16} />}
                  {added ? "Added!" : "Add to cart"}
                </button>

                <button
                  onClick={() => toggleWishlist(product)}
                  className={`w-12 h-12 rounded-xl border flex items-center justify-center transition-all duration-200 ${
                    wishlisted
                      ? "bg-red-500 border-red-500 text-white"
                      : "border-slate-700 text-slate-400 hover:border-slate-500 hover:text-white"
                  }`}
                >
                  <Heart
                    size={16}
                    fill={wishlisted ? "currentColor" : "none"}
                  />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductModal;
