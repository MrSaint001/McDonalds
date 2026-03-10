import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { CartProvider } from "./context/CartContext";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Menu from "./components/Menu";
import Cart from "./components/Cart";
import Locator from "./components/Locator";
import VeoStudio from "./components/VeoStudio";
import Account from "./components/Account";
import { motion, AnimatePresence } from "motion/react";
import { ArrowRight } from "lucide-react";

function HomePage() {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
    >
      <Hero />
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            <div className="relative rounded-[40px] overflow-hidden group aspect-[16/9]">
              <img 
                src="https://images.unsplash.com/photo-1594212699903-ec8a3eca50f5?auto=format&fit=crop&q=80&w=1200" 
                alt="Promotion 1" 
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent p-12 flex flex-col justify-end">
                <h3 className="text-3xl font-black text-white uppercase italic mb-2">Family Combo Deal</h3>
                <p className="text-gray-300 mb-6">Get 4 burgers, 2 large fries, and 4 drinks for just $24.99.</p>
                <button className="btn-secondary w-fit">Order Deal</button>
              </div>
            </div>
            <div className="relative rounded-[40px] overflow-hidden group aspect-[16/9]">
              <img 
                src="https://images.unsplash.com/photo-1534353436294-0dbd4bdac845?auto=format&fit=crop&q=80&w=1200" 
                alt="Promotion 2" 
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent p-12 flex flex-col justify-end">
                <h3 className="text-3xl font-black text-white uppercase italic mb-2">Morning Freshness</h3>
                <p className="text-gray-300 mb-6">Start your day with our premium breakfast muffins and fresh coffee.</p>
                <button className="btn-secondary w-fit">View Breakfast</button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </motion.div>
  );
}

export default function App() {
  return (
    <CartProvider>
      <Router>
        <div className="min-h-screen flex flex-col">
          <Navbar />
          <main className="flex-grow">
            <AnimatePresence mode="wait">
              <Routes>
                <Route path="/" element={<HomePage />} />
                <Route path="/menu" element={<Menu />} />
                <Route path="/cart" element={<Cart />} />
                <Route path="/locator" element={<Locator />} />
                <Route path="/veo" element={<VeoStudio />} />
                <Route path="/account" element={<Account />} />
                <Route path="/deals" element={<HomePage />} />
              </Routes>
            </AnimatePresence>
          </main>
          
          <footer className="bg-accent text-white py-20">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
                <div className="col-span-1 md:col-span-1">
                  <div className="flex items-center gap-2 mb-8">
                    <div className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center">
                      <span className="text-secondary text-2xl font-black italic">G</span>
                    </div>
                    <span className="text-xl font-display font-bold tracking-tighter text-white">GoldenBites</span>
                  </div>
                  <p className="text-gray-400 text-sm leading-relaxed">
                    Bringing the golden standard of fast food to your doorstep. Quality ingredients, lightning-fast service.
                  </p>
                </div>
                
                <div>
                  <h4 className="font-bold uppercase tracking-widest mb-6 text-secondary">Quick Links</h4>
                  <ul className="space-y-4 text-sm text-gray-400">
                    <li><a href="#" className="hover:text-white transition-colors">Menu</a></li>
                    <li><a href="#" className="hover:text-white transition-colors">Deals</a></li>
                    <li><a href="#" className="hover:text-white transition-colors">Restaurant Locator</a></li>
                    <li><a href="#" className="hover:text-white transition-colors">Gift Cards</a></li>
                  </ul>
                </div>
                
                <div>
                  <h4 className="font-bold uppercase tracking-widest mb-6 text-secondary">Support</h4>
                  <ul className="space-y-4 text-sm text-gray-400">
                    <li><a href="#" className="hover:text-white transition-colors">Contact Us</a></li>
                    <li><a href="#" className="hover:text-white transition-colors">Order Status</a></li>
                    <li><a href="#" className="hover:text-white transition-colors">FAQ</a></li>
                    <li><a href="#" className="hover:text-white transition-colors">Privacy Policy</a></li>
                  </ul>
                </div>
                
                <div>
                  <h4 className="font-bold uppercase tracking-widest mb-6 text-secondary">Join the Club</h4>
                  <p className="text-sm text-gray-400 mb-6">Subscribe to get exclusive deals and early access to new items.</p>
                  <div className="flex gap-2">
                    <input type="email" placeholder="Email" className="bg-white/10 border border-white/10 rounded-full px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary/50 w-full" />
                    <button className="bg-primary p-2 rounded-full hover:bg-red-700 transition-colors">
                      <ArrowRight size={20} />
                    </button>
                  </div>
                </div>
              </div>
              
              <div className="pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-gray-500 uppercase tracking-widest">
                <p>© 2026 GoldenBites International. All Rights Reserved.</p>
                <div className="flex gap-8">
                  <a href="#" className="hover:text-white">Terms</a>
                  <a href="#" className="hover:text-white">Privacy</a>
                  <a href="#" className="hover:text-white">Cookies</a>
                </div>
              </div>
            </div>
          </footer>
        </div>
      </Router>
    </CartProvider>
  );
}

