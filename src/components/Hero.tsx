import { motion } from "motion/react";
import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";

export default function Hero() {
  return (
    <div className="relative pt-20 overflow-hidden bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-24 lg:pt-32 lg:pb-40">
        <div className="relative z-10 lg:w-1/2">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
          >
            <span className="inline-block px-4 py-1.5 mb-6 text-sm font-bold tracking-widest uppercase bg-secondary/20 text-accent rounded-full">
              Limited Time Offer
            </span>
            <h1 className="text-6xl sm:text-7xl lg:text-8xl font-black leading-[0.9] mb-8 text-primary uppercase italic">
              The Golden <br />
              <span className="text-secondary">Double</span> <br />
              Is Back.
            </h1>
            <p className="text-lg text-gray-600 mb-10 max-w-md">
              Two 100% beef patties, melted cheese, and our signature sauce. 
              Experience the legend again for a limited time.
            </p>
            <div className="flex flex-wrap gap-4">
              <Link to="/menu" className="btn-primary flex items-center gap-2 text-lg">
                Order Now <ArrowRight size={20} />
              </Link>
              <Link to="/deals" className="btn-secondary text-lg">
                View Deals
              </Link>
            </div>
          </motion.div>
        </div>
        
        <motion.div
          initial={{ opacity: 0, scale: 0.8, rotate: 10 }}
          animate={{ opacity: 1, scale: 1, rotate: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="absolute top-1/2 right-0 -translate-y-1/2 w-full lg:w-1/2 h-full pointer-events-none"
        >
          <div className="relative w-full h-full">
            <img
              src="https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&q=80&w=1200"
              alt="Golden Double Burger"
              className="w-full h-full object-contain drop-shadow-[0_35px_35px_rgba(0,0,0,0.25)]"
              referrerPolicy="no-referrer"
            />
            {/* Decorative elements */}
            <div className="absolute top-1/4 right-1/4 w-32 h-32 bg-secondary rounded-full blur-3xl opacity-30 animate-pulse" />
            <div className="absolute bottom-1/4 left-1/4 w-48 h-48 bg-primary rounded-full blur-3xl opacity-20 animate-pulse" />
          </div>
        </motion.div>
      </div>
      
      {/* Background Text */}
      <div className="absolute bottom-0 left-0 w-full overflow-hidden whitespace-nowrap pointer-events-none opacity-[0.03] select-none">
        <span className="text-[20vw] font-black uppercase italic leading-none">
          GOLDEN BITES GOLDEN BITES GOLDEN BITES
        </span>
      </div>
    </div>
  );
}
