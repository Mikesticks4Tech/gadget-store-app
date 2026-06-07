import { ShoppingCart, User, Search, X } from "lucide-react";
import { useCart } from "../context/CartContext";
import { useState } from "react";

type NavbarProps = {
  onCartClick: () => void;
  searchQuery: string;
  onSearchChange: (query: string) => void;
};

const Navbar = ({ onCartClick, searchQuery, onSearchChange }: NavbarProps) => {
  const { cartCount } = useCart();
  const [focused, setFocused] = useState(false);

  return (
    <nav className="sticky top-0 z-50 backdrop-blur-xl bg-slate-950/80 border-b border-slate-800/60 text-white px-6 py-3.5 flex items-center justify-between gap-4">
      {/* LOGO */}
      <h1 className="text-lg font-bold tracking-tight whitespace-nowrap">
        <span className="text-blue-400">$tick$</span>
        <span className="text-white ml-1.5">GadgetHub</span>
      </h1>

      {/* LIVE SEARCH */}
      <div
        className={`hidden md:flex flex-1 max-w-md items-center gap-2 px-4 py-2 rounded-xl border transition-all duration-200 ${
          focused
            ? "bg-slate-800 border-blue-500 shadow-[0_0_0_3px_rgba(59,130,246,0.15)]"
            : "bg-slate-800/60 border-slate-700"
        }`}
      >
        <Search size={15} className="text-slate-400 shrink-0" />
        <input
          type="text"
          value={searchQuery}
          onChange={(e) => onSearchChange(e.target.value)}
          onFocus={() => setFocused(true)}
          onBlur={() => setFocused(false)}
          placeholder="Search gadgets..."
          className="flex-1 bg-transparent text-sm text-white placeholder-slate-500 focus:outline-none"
        />
        {searchQuery && (
          <button
            onClick={() => onSearchChange("")}
            className="text-slate-400 hover:text-white transition"
          >
            <X size={14} />
          </button>
        )}
      </div>

      {/* ACTIONS */}
      <div className="flex items-center gap-5">
        <User
          size={20}
          className="cursor-pointer text-slate-400 hover:text-white transition"
        />

        <button
          onClick={onCartClick}
          className="relative cursor-pointer text-slate-400 hover:text-white transition"
          aria-label="Open cart"
        >
          <ShoppingCart size={20} />
          {cartCount > 0 && (
            <span className="absolute -top-2 -right-2 bg-blue-500 text-white text-[10px] font-bold min-w-[18px] h-[18px] flex items-center justify-center rounded-full px-1 leading-none">
              {cartCount}
            </span>
          )}
        </button>
      </div>
    </nav>
  );
};

export default Navbar;
