import { RESTAURANTS } from "../constants";
import { MapPin, Clock, Info, Navigation } from "lucide-react";
import { motion } from "motion/react";

export default function Locator() {
  return (
    <div className="pt-32 pb-24 bg-gray-50 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-6">
          <div>
            <h2 className="text-4xl font-black uppercase italic mb-4 border-l-8 border-primary pl-6">
              Find a <span className="text-primary">Restaurant</span>
            </h2>
            <p className="text-gray-500">Discover GoldenBites locations near you and their available services.</p>
          </div>
          
          <div className="flex gap-2 w-full md:w-auto">
            <input 
              type="text" 
              placeholder="Enter City or Zip Code" 
              className="flex-1 md:w-64 px-6 py-3 rounded-full border border-gray-200 focus:outline-none focus:ring-2 focus:ring-primary/20"
            />
            <button className="btn-primary">Search</button>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* List */}
          <div className="lg:col-span-1 space-y-4">
            {RESTAURANTS.map((res) => (
              <motion.div
                key={res.id}
                whileHover={{ x: 10 }}
                className="bg-white p-6 rounded-3xl shadow-sm border border-gray-100 cursor-pointer hover:border-primary transition-all"
              >
                <div className="flex justify-between items-start mb-4">
                  <h3 className="text-xl font-bold uppercase tracking-tight">{res.name}</h3>
                  <div className="bg-secondary/20 p-2 rounded-full text-accent">
                    <Navigation size={18} />
                  </div>
                </div>
                
                <div className="space-y-3 text-sm text-gray-500 mb-6">
                  <div className="flex items-center gap-3">
                    <MapPin size={16} className="text-primary" />
                    <span>{res.address}</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <Clock size={16} className="text-primary" />
                    <span>{res.hours}</span>
                  </div>
                </div>

                <div className="flex flex-wrap gap-2">
                  {res.services.map((service) => (
                    <span 
                      key={service}
                      className="px-3 py-1 bg-gray-100 rounded-full text-[10px] font-bold uppercase tracking-widest text-gray-600"
                    >
                      {service}
                    </span>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>

          {/* Map Placeholder */}
          <div className="lg:col-span-2 bg-gray-200 rounded-[40px] relative overflow-hidden min-h-[500px] border-4 border-white shadow-xl">
            <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1524661135-423995f22d0b?auto=format&fit=crop&q=80&w=1200')] bg-cover bg-center opacity-50 grayscale" />
            <div className="absolute inset-0 bg-gradient-to-br from-primary/10 to-secondary/10" />
            
            {/* Markers */}
            {RESTAURANTS.map((res, idx) => (
              <motion.div
                key={res.id}
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ delay: 0.5 + idx * 0.2 }}
                style={{ 
                  top: `${30 + idx * 20}%`, 
                  left: `${40 + idx * 15}%` 
                }}
                className="absolute"
              >
                <div className="relative group">
                  <div className="w-12 h-12 bg-primary rounded-full flex items-center justify-center text-secondary shadow-lg cursor-pointer hover:scale-110 transition-transform">
                    <span className="font-black italic text-xl">G</span>
                  </div>
                  <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 bg-white px-3 py-1 rounded-lg shadow-xl text-xs font-bold whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity">
                    {res.name}
                  </div>
                </div>
              </motion.div>
            ))}

            <div className="absolute bottom-8 left-8 right-8 glass p-6 rounded-3xl flex items-center justify-between">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center text-primary">
                  <Info size={24} />
                </div>
                <div>
                  <p className="font-bold uppercase text-sm">Location Services</p>
                  <p className="text-xs text-gray-500">Allow location access to find the nearest GoldenBites.</p>
                </div>
              </div>
              <button className="btn-primary text-sm py-2">Enable GPS</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
