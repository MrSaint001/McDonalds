import { useState, useEffect } from "react";
import { Order } from "../types";
import { User, Package, Heart, Settings, LogOut, ChevronRight, CheckCircle2 } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { useLocation } from "react-router-dom";

export default function Account() {
  const [orders, setOrders] = useState<Order[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const location = useLocation();
  const showSuccess = new URLSearchParams(location.search).get("order_success") === "true";

  useEffect(() => {
    const fetchOrders = async () => {
      try {
        const response = await fetch("/api/orders/demo@user.com");
        if (response.ok) {
          const data = await response.json();
          setOrders(data);
        }
      } catch (err) {
        console.error(err);
      } finally {
        setIsLoading(false);
      }
    };
    fetchOrders();
  }, []);

  const tabs = [
    { id: "orders", name: "Recent Orders", icon: Package },
    { id: "favorites", name: "Favorites", icon: Heart },
    { id: "settings", name: "Settings", icon: Settings },
  ];

  const [activeTab, setActiveTab] = useState("orders");

  return (
    <div className="pt-32 pb-24 bg-gray-50 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <AnimatePresence>
          {showSuccess && (
            <motion.div
              initial={{ opacity: 0, y: -50 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -50 }}
              className="mb-12 p-6 bg-green-500 text-white rounded-3xl flex items-center justify-between shadow-xl shadow-green-500/20"
            >
              <div className="flex items-center gap-4">
                <CheckCircle2 size={32} />
                <div>
                  <h3 className="text-xl font-black uppercase italic">Order Confirmed!</h3>
                  <p className="text-sm text-green-100">Your GoldenBites are being prepared and will be ready soon.</p>
                </div>
              </div>
              <button className="px-6 py-2 bg-white text-green-600 rounded-full font-bold text-sm uppercase tracking-widest">
                Track Order
              </button>
            </motion.div>
          )}
        </AnimatePresence>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-12">
          {/* Sidebar */}
          <div className="lg:col-span-1 space-y-8">
            <div className="bg-white p-8 rounded-[40px] shadow-sm border border-gray-100 text-center">
              <div className="w-24 h-24 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-6 text-primary">
                <User size={48} />
              </div>
              <h3 className="text-2xl font-black uppercase italic mb-1">Demo User</h3>
              <p className="text-sm text-gray-400 mb-8 uppercase tracking-widest">Gold Member</p>
              
              <div className="space-y-2">
                {tabs.map((tab) => (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    className={`w-full flex items-center gap-4 px-6 py-4 rounded-2xl font-bold uppercase tracking-widest text-sm transition-all ${
                      activeTab === tab.id 
                        ? "bg-primary text-white shadow-lg shadow-primary/20" 
                        : "bg-gray-50 text-gray-500 hover:bg-gray-100"
                    }`}
                  >
                    <tab.icon size={20} />
                    <span>{tab.name}</span>
                  </button>
                ))}
              </div>

              <hr className="my-8 border-gray-100" />
              
              <button className="w-full flex items-center gap-4 px-6 py-4 rounded-2xl font-bold uppercase tracking-widest text-sm text-red-500 hover:bg-red-50 transition-all">
                <LogOut size={20} />
                <span>Sign Out</span>
              </button>
            </div>
          </div>

          {/* Content */}
          <div className="lg:col-span-3">
            <div className="bg-white p-10 rounded-[40px] shadow-sm border border-gray-100 min-h-[600px]">
              <h2 className="text-3xl font-black uppercase italic mb-12 border-l-8 border-primary pl-6">
                {tabs.find(t => t.id === activeTab)?.name}
              </h2>

              {activeTab === "orders" && (
                <div className="space-y-6">
                  {isLoading ? (
                    <div className="flex flex-col items-center justify-center py-20 text-gray-400">
                      <div className="w-12 h-12 border-4 border-primary border-t-transparent rounded-full animate-spin mb-4" />
                      <p className="font-bold uppercase tracking-widest">Loading Orders...</p>
                    </div>
                  ) : orders.length === 0 ? (
                    <div className="text-center py-20 text-gray-400">
                      <Package size={64} className="mx-auto mb-6 opacity-20" />
                      <p className="font-bold uppercase tracking-widest">No Recent Orders</p>
                    </div>
                  ) : (
                    orders.map((order) => (
                      <motion.div
                        key={order.id}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="p-6 bg-gray-50 rounded-3xl border border-gray-100 hover:border-primary transition-all group"
                      >
                        <div className="flex justify-between items-start mb-6">
                          <div>
                            <p className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-1">Order #{order.id}</p>
                            <p className="text-sm font-bold">{new Date(order.created_at).toLocaleDateString()} at {new Date(order.created_at).toLocaleTimeString()}</p>
                          </div>
                          <div className="bg-green-100 text-green-600 px-4 py-1 rounded-full text-[10px] font-black uppercase tracking-widest">
                            {order.status}
                          </div>
                        </div>
                        
                        <div className="flex items-center gap-4 mb-6">
                          <div className="flex -space-x-4">
                            {order.items.slice(0, 3).map((item, idx) => (
                              <img 
                                key={idx}
                                src={item.image} 
                                alt={item.name}
                                className="w-12 h-12 rounded-full border-4 border-white object-cover shadow-sm"
                                referrerPolicy="no-referrer"
                              />
                            ))}
                            {order.items.length > 3 && (
                              <div className="w-12 h-12 rounded-full border-4 border-white bg-gray-200 flex items-center justify-center text-[10px] font-bold">
                                +{order.items.length - 3}
                              </div>
                            )}
                          </div>
                          <div className="flex-1">
                            <p className="text-sm font-bold uppercase tracking-tight">
                              {order.items.map(i => i.name).join(", ").slice(0, 50)}...
                            </p>
                          </div>
                          <div className="text-right">
                            <p className="text-xl font-black text-primary italic">${order.total.toFixed(2)}</p>
                          </div>
                        </div>

                        <button className="w-full flex items-center justify-center gap-2 py-3 bg-white rounded-2xl font-bold uppercase tracking-widest text-xs border border-gray-200 group-hover:bg-primary group-hover:text-white group-hover:border-primary transition-all">
                          Reorder Items <ChevronRight size={16} />
                        </button>
                      </motion.div>
                    ))
                  )}
                </div>
              )}

              {activeTab === "favorites" && (
                <div className="text-center py-20 text-gray-400">
                  <Heart size={64} className="mx-auto mb-6 opacity-20" />
                  <p className="font-bold uppercase tracking-widest">No Favorites Yet</p>
                </div>
              )}

              {activeTab === "settings" && (
                <div className="space-y-8 max-w-md">
                  <div className="space-y-4">
                    <label className="block text-xs font-bold uppercase tracking-widest text-gray-400">Full Name</label>
                    <input type="text" defaultValue="Demo User" className="w-full px-6 py-4 bg-gray-50 rounded-2xl border border-gray-100 focus:outline-none focus:ring-2 focus:ring-primary/20" />
                  </div>
                  <div className="space-y-4">
                    <label className="block text-xs font-bold uppercase tracking-widest text-gray-400">Email Address</label>
                    <input type="email" defaultValue="demo@user.com" className="w-full px-6 py-4 bg-gray-50 rounded-2xl border border-gray-100 focus:outline-none focus:ring-2 focus:ring-primary/20" />
                  </div>
                  <button className="btn-primary w-full">Save Changes</button>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
