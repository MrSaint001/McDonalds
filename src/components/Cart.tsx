import { useCart } from "../context/CartContext";
import { Trash2, Plus, Minus, ShoppingBag, ArrowRight, CreditCard } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "motion/react";
import { useState } from "react";

export default function Cart() {
  const { items, removeFromCart, updateQuantity, total, clearCart } = useCart();
  const [isCheckingOut, setIsCheckingOut] = useState(false);
  const navigate = useNavigate();

  const handleCheckout = async () => {
    setIsCheckingOut(true);
    // Simulate API call
    try {
      const response = await fetch("/api/orders", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          email: "demo@user.com", // Mock user
          name: "Demo User",
          items,
          total
        })
      });
      if (response.ok) {
        clearCart();
        navigate("/account?order_success=true");
      }
    } catch (err) {
      console.error(err);
    } finally {
      setIsCheckingOut(false);
    }
  };

  if (items.length === 0) {
    return (
      <div className="pt-32 pb-24 min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center p-8 max-w-md">
          <div className="w-24 h-24 bg-gray-200 rounded-full flex items-center justify-center mx-auto mb-8">
            <ShoppingBag size={48} className="text-gray-400" />
          </div>
          <h2 className="text-3xl font-black uppercase italic mb-4">Your Bag is Empty</h2>
          <p className="text-gray-500 mb-8">Looks like you haven't added any GoldenBites to your order yet.</p>
          <Link to="/menu" className="btn-primary inline-flex items-center gap-2">
            Browse Menu <ArrowRight size={20} />
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="pt-32 pb-24 bg-gray-50 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-4xl font-black uppercase italic mb-12 border-l-8 border-primary pl-6">
          Your <span className="text-primary">Order</span>
        </h2>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          {/* Items List */}
          <div className="lg:col-span-2 space-y-4">
            <AnimatePresence mode="popLayout">
              {items.map((item) => (
                <motion.div
                  layout
                  key={item.id}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 20 }}
                  className="bg-white p-6 rounded-3xl flex items-center gap-6 shadow-sm border border-gray-100"
                >
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-24 h-24 rounded-2xl object-cover"
                    referrerPolicy="no-referrer"
                  />
                  <div className="flex-1">
                    <h3 className="text-lg font-bold uppercase tracking-tight">{item.name}</h3>
                    <p className="text-sm text-gray-500 mb-4">${item.price.toFixed(2)}</p>
                    
                    <div className="flex items-center gap-4">
                      <div className="flex items-center bg-gray-100 rounded-full p-1">
                        <button
                          onClick={() => updateQuantity(item.id, item.quantity - 1)}
                          className="p-1 hover:bg-white rounded-full transition-colors"
                        >
                          <Minus size={16} />
                        </button>
                        <span className="w-8 text-center font-bold">{item.quantity}</span>
                        <button
                          onClick={() => updateQuantity(item.id, item.quantity + 1)}
                          className="p-1 hover:bg-white rounded-full transition-colors"
                        >
                          <Plus size={16} />
                        </button>
                      </div>
                      <button
                        onClick={() => removeFromCart(item.id)}
                        className="text-red-500 hover:text-red-700 transition-colors"
                      >
                        <Trash2 size={20} />
                      </button>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-xl font-black text-primary italic">
                      ${(item.price * item.quantity).toFixed(2)}
                    </p>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>

          {/* Summary */}
          <div className="lg:col-span-1">
            <div className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100 sticky top-32">
              <h3 className="text-2xl font-black uppercase italic mb-8">Summary</h3>
              
              <div className="space-y-4 mb-8">
                <div className="flex justify-between text-gray-500">
                  <span>Subtotal</span>
                  <span>${total.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-gray-500">
                  <span>Tax (8%)</span>
                  <span>${(total * 0.08).toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-gray-500">
                  <span>Delivery Fee</span>
                  <span className="text-green-600 font-bold uppercase text-xs">Free</span>
                </div>
                <hr className="border-gray-100" />
                <div className="flex justify-between text-2xl font-black italic">
                  <span>Total</span>
                  <span className="text-primary">${(total * 1.08).toFixed(2)}</span>
                </div>
              </div>

              <div className="space-y-4">
                <button
                  disabled={isCheckingOut}
                  onClick={handleCheckout}
                  className="w-full btn-primary flex items-center justify-center gap-2 py-4 text-lg disabled:opacity-50"
                >
                  {isCheckingOut ? (
                    <span className="animate-pulse">Processing...</span>
                  ) : (
                    <>
                      <CreditCard size={20} />
                      <span>Checkout Now</span>
                    </>
                  )}
                </button>
                <Link
                  to="/menu"
                  className="w-full btn-secondary flex items-center justify-center gap-2 py-4 text-lg"
                >
                  Add More Items
                </Link>
              </div>
              
              <p className="text-center text-xs text-gray-400 mt-6 uppercase tracking-widest leading-relaxed">
                By clicking checkout, you agree to our <br />
                <span className="underline cursor-pointer">Terms of Service</span>
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
