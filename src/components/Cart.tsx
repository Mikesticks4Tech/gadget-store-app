import {
  X,
  ShoppingCart,
  Trash2,
  Plus,
  Minus,
  ArrowRight,
  CheckCircle2,
  Package,
} from "lucide-react";
import { useCart } from "../context/CartContext";
import { useState } from "react";

type Props = { isOpen: boolean; onClose: () => void };
type Step = "cart" | "checkout" | "success";

const Cart = ({ isOpen, onClose }: Props) => {
  const {
    cart,
    removeFromCart,
    increaseQty,
    decreaseQty,
    clearCart,
    cartTotal,
  } = useCart();
  const [step, setStep] = useState<Step>("cart");
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    address: "",
  });
  const [errors, setErrors] = useState<Partial<typeof form>>({});

  if (!isOpen) return null;

  const validate = () => {
    const errs: Partial<typeof form> = {};
    if (!form.name.trim()) errs.name = "Name is required";
    if (!form.email.includes("@")) errs.email = "Valid email required";
    if (form.phone.length < 11) errs.phone = "Valid phone required";
    if (!form.address.trim()) errs.address = "Address is required";
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleCheckout = () => {
    if (validate()) {
      setStep("success");
      setTimeout(() => clearCart(), 300);
    }
  };

  const handleClose = () => {
    setStep("cart");
    setForm({ name: "", email: "", phone: "", address: "" });
    setErrors({});
    onClose();
  };

  const shipping = cartTotal >= 50000 ? 0 : 2500;
  const grandTotal = cartTotal + shipping;

  return (
    <>
      {/* Overlay */}
      <div
        className="fixed inset-0 bg-black/50 backdrop-blur-sm z-40"
        onClick={handleClose}
      />

      {/* Drawer */}
      <div className="fixed top-0 right-0 h-screen w-full sm:w-[420px] bg-slate-900 border-l border-slate-800 z-50 flex flex-col shadow-2xl">
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-slate-800">
          <div className="flex items-center gap-2">
            {step === "cart" && (
              <ShoppingCart size={18} className="text-blue-400" />
            )}
            {step === "checkout" && (
              <Package size={18} className="text-blue-400" />
            )}
            {step === "success" && (
              <CheckCircle2 size={18} className="text-green-400" />
            )}
            <h2 className="font-bold text-white text-lg">
              {step === "cart" && "Your Cart"}
              {step === "checkout" && "Checkout"}
              {step === "success" && "Order Placed!"}
            </h2>
          </div>
          <button
            onClick={handleClose}
            className="text-slate-400 hover:text-white transition"
          >
            <X size={18} />
          </button>
        </div>

        {/* Step indicators */}
        {step !== "success" && (
          <div className="flex px-6 py-3 border-b border-slate-800 gap-2">
            {(["cart", "checkout"] as Step[]).map((s, i) => (
              <div key={s} className="flex items-center gap-2">
                <div
                  className={`w-6 h-6 rounded-full text-xs font-bold flex items-center justify-center transition ${
                    step === s
                      ? "bg-blue-500 text-white"
                      : i < ["cart", "checkout"].indexOf(step)
                        ? "bg-green-500 text-white"
                        : "bg-slate-700 text-slate-500"
                  }`}
                >
                  {i + 1}
                </div>
                <span
                  className={`text-xs ${step === s ? "text-white" : "text-slate-500"}`}
                >
                  {s === "cart" ? "Cart" : "Details"}
                </span>
                {i === 0 && <div className="w-8 h-px bg-slate-700 mx-1" />}
              </div>
            ))}
          </div>
        )}

        {/* CONTENT */}
        <div className="flex-1 overflow-y-auto">
          {/* ---- CART STEP ---- */}
          {step === "cart" && (
            <div className="p-4 space-y-3">
              {cart.length === 0 ? (
                <div className="flex flex-col items-center justify-center py-20 text-center">
                  <ShoppingCart size={48} className="text-slate-700 mb-4" />
                  <p className="text-slate-400 font-medium">
                    Your cart is empty
                  </p>
                  <p className="text-slate-600 text-sm mt-1">
                    Add some gadgets to get started
                  </p>
                  <button
                    onClick={handleClose}
                    className="mt-5 text-blue-400 text-sm hover:text-blue-300 transition"
                  >
                    Continue shopping →
                  </button>
                </div>
              ) : (
                cart.map((item) => (
                  <div
                    key={item.id}
                    className="flex gap-3 bg-slate-800/50 border border-slate-800 rounded-xl p-3"
                  >
                    <img
                      src={item.image}
                      alt={item.name}
                      className="w-20 h-20 object-cover rounded-lg shrink-0"
                    />
                    <div className="flex-1 min-w-0">
                      <h3 className="text-sm font-semibold text-white truncate">
                        {item.name}
                      </h3>
                      <p className="text-blue-400 font-bold mt-0.5">
                        ₦{item.price.toLocaleString()}
                      </p>
                      <div className="flex items-center justify-between mt-2">
                        <div className="flex items-center gap-2">
                          <button
                            onClick={() => decreaseQty(item.id)}
                            className="w-7 h-7 rounded-lg bg-slate-700 hover:bg-slate-600 flex items-center justify-center transition"
                          >
                            <Minus size={12} />
                          </button>
                          <span className="text-sm font-medium w-4 text-center">
                            {item.quantity}
                          </span>
                          <button
                            onClick={() => increaseQty(item.id)}
                            className="w-7 h-7 rounded-lg bg-slate-700 hover:bg-slate-600 flex items-center justify-center transition"
                          >
                            <Plus size={12} />
                          </button>
                        </div>
                        <button
                          onClick={() => removeFromCart(item.id)}
                          className="text-slate-500 hover:text-red-400 transition"
                        >
                          <Trash2 size={15} />
                        </button>
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>
          )}

          {/* ---- CHECKOUT STEP ---- */}
          {step === "checkout" && (
            <div className="p-5 space-y-4">
              <h3 className="text-sm font-semibold text-slate-400 uppercase tracking-wider">
                Delivery details
              </h3>
              {(
                ["name", "email", "phone", "address"] as (keyof typeof form)[]
              ).map((field) => (
                <div key={field}>
                  <label className="block text-sm text-slate-400 mb-1.5 capitalize">
                    {field}
                  </label>
                  <input
                    type={
                      field === "email"
                        ? "email"
                        : field === "phone"
                          ? "tel"
                          : "text"
                    }
                    placeholder={
                      field === "name"
                        ? "Full name"
                        : field === "email"
                          ? "you@email.com"
                          : field === "phone"
                            ? "080XXXXXXXX"
                            : "Delivery address"
                    }
                    value={form[field]}
                    onChange={(e) =>
                      setForm((f) => ({ ...f, [field]: e.target.value }))
                    }
                    className={`w-full bg-slate-800 border rounded-xl px-4 py-2.5 text-white text-sm placeholder-slate-600 focus:outline-none transition ${
                      errors[field]
                        ? "border-red-500"
                        : "border-slate-700 focus:border-blue-500"
                    }`}
                  />
                  {errors[field] && (
                    <p className="text-red-400 text-xs mt-1">{errors[field]}</p>
                  )}
                </div>
              ))}

              {/* Order summary mini */}
              <div className="mt-4 bg-slate-800/50 rounded-xl p-4 space-y-2">
                <h4 className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-3">
                  Order summary
                </h4>
                {cart.map((item) => (
                  <div key={item.id} className="flex justify-between text-sm">
                    <span className="text-slate-400">
                      {item.name} × {item.quantity}
                    </span>
                    <span className="text-white">
                      ₦{(item.price * item.quantity).toLocaleString()}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* ---- SUCCESS STEP ---- */}
          {step === "success" && (
            <div className="flex flex-col items-center justify-center py-24 px-6 text-center">
              <div className="w-20 h-20 bg-green-500/10 rounded-full flex items-center justify-center mb-5">
                <CheckCircle2 size={40} className="text-green-400" />
              </div>
              <h3 className="text-xl font-bold text-white mb-2">
                Order confirmed!
              </h3>
              <p className="text-slate-400 text-sm mb-1">
                Thanks, {form.name.split(" ")[0]}!
              </p>
              <p className="text-slate-500 text-sm">
                We'll deliver to {form.address}.
              </p>
              <p className="text-slate-600 text-xs mt-4">
                Confirmation sent to {form.email}
              </p>
              <button
                onClick={handleClose}
                className="mt-8 bg-blue-500 hover:bg-blue-600 text-white font-semibold px-6 py-3 rounded-xl transition"
              >
                Continue shopping
              </button>
            </div>
          )}
        </div>

        {/* FOOTER */}
        {cart.length > 0 && step !== "success" && (
          <div className="border-t border-slate-800 p-5 space-y-3">
            <div className="space-y-1.5 text-sm">
              <div className="flex justify-between text-slate-400">
                <span>Subtotal</span>
                <span>₦{cartTotal.toLocaleString()}</span>
              </div>
              <div className="flex justify-between text-slate-400">
                <span>Shipping</span>
                <span className={shipping === 0 ? "text-green-400" : ""}>
                  {shipping === 0 ? "Free" : `₦${shipping.toLocaleString()}`}
                </span>
              </div>
              {shipping > 0 && (
                <p className="text-slate-600 text-xs">
                  Add ₦{(50000 - cartTotal).toLocaleString()} more for free
                  shipping
                </p>
              )}
              <div className="flex justify-between text-white font-bold text-base pt-2 border-t border-slate-800">
                <span>Total</span>
                <span>₦{grandTotal.toLocaleString()}</span>
              </div>
            </div>

            {step === "cart" ? (
              <button
                onClick={() => setStep("checkout")}
                className="w-full flex items-center justify-center gap-2 bg-blue-500 hover:bg-blue-600 text-white font-semibold py-3 rounded-xl transition active:scale-95"
              >
                Proceed to checkout <ArrowRight size={16} />
              </button>
            ) : (
              <div className="flex gap-3">
                <button
                  onClick={() => setStep("cart")}
                  className="px-4 py-3 rounded-xl border border-slate-700 text-slate-400 hover:text-white hover:border-slate-600 transition text-sm"
                >
                  Back
                </button>
                <button
                  onClick={handleCheckout}
                  className="flex-1 flex items-center justify-center gap-2 bg-green-500 hover:bg-green-600 text-white font-semibold py-3 rounded-xl transition active:scale-95"
                >
                  Place order · ₦{grandTotal.toLocaleString()}
                </button>
              </div>
            )}
          </div>
        )}
      </div>
    </>
  );
};

export default Cart;
