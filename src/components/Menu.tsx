import { useState } from "react";
import { MENU_ITEMS } from "../constants";
import { MenuItem } from "../types";
import { useCart } from "../context/CartContext";
import { Plus, ShoppingBag } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

export default function Menu() {
  const [activeCategory, setActiveCategory] = useState<string>("all");
  const { addToCart } = useCart();

  const categories = [
    { id: "all", name: "All Items" },
    { id: "burgers", name: "Burgers" },
    { id: "fries", name: "Fries" },
    { id: "drinks", name: "Drinks" },
    { id: "desserts", name: "Desserts" },
    { id: "breakfast", name: "Breakfast" },
  ];

  const filteredItems = activeCategory === "all" 
    ? MENU_ITEMS 
    : MENU_ITEMS.filter(item => item.category === activeCategory);

  return (
    <div className="pt-32 pb-24 bg-gray-50 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-12">
          <h2 className="text-4xl font-black uppercase italic mb-8 border-l-8 border-primary pl-6">
            Explore Our <span className="text-primary">Menu</span>
          </h2>
          
          <div className="flex flex-wrap gap-3">
            {categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setActiveCategory(cat.id)}
                className={`px-6 py-2.5 rounded-full text-sm font-bold uppercase tracking-wider transition-all ${
                  activeCategory === cat.id 
                    ? "bg-primary text-white shadow-lg shadow-primary/30" 
                    : "bg-white text-accent hover:bg-gray-100"
                }`}
              >
                {cat.name}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          <AnimatePresence mode="popLayout">
            {filteredItems.map((item) => (
              <motion.div
                layout
                key={item.id}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.3 }}
                className="group bg-white rounded-3xl overflow-hidden shadow-sm hover:shadow-xl transition-all border border-gray-100"
              >
                <div className="relative aspect-[4/3] overflow-hidden">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full font-bold text-sm">
                    ${item.price.toFixed(2)}
                  </div>
                </div>
                
                <div className="p-6">
                  <div className="flex justify-between items-start mb-2">
                    <h3 className="text-xl font-bold uppercase tracking-tight">{item.name}</h3>
                    {item.calories && (
                      <span className="text-xs font-medium text-gray-400 uppercase tracking-widest">
                        {item.calories} CAL
                      </span>
                    )}
                  </div>
                  <p className="text-gray-500 text-sm mb-6 line-clamp-2">
                    {item.description}
                  </p>
                  
                  <button
                    onClick={() => addToCart(item)}
                    className="w-full btn-secondary flex items-center justify-center gap-2 group-hover:bg-primary group-hover:text-white"
                  >
                    <Plus size={20} />
                    <span>Add to Order</span>
                  </button>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
