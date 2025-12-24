import { motion } from "motion/react";
import { Link } from "react-router-dom";
import { Sparkles, ArrowLeft } from "lucide-react";
import { Navigation } from "./Navigation";
import { Footer } from "./Footer";

interface ComingSoonProps {
  title: string;
  subtitle: string;
  description: string;
}

export function ComingSoon({ title, subtitle, description }: ComingSoonProps) {
  return (
    <div className="min-h-screen bg-[#F5EFE0]">
      <Navigation />

      {/* Coming Soon Section */}
      <section className="min-h-screen flex items-center justify-center px-6 py-32">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            {/* Badge */}
            <motion.div 
              className="inline-flex items-center gap-2 mb-8 px-6 py-2 border-2 border-[#1a1a1a]/30 text-[#1a1a1a] text-xs tracking-[0.3em] uppercase"
              whileHover={{ scale: 1.05, rotate: [0, -2, 2, 0] }}
              animate={{ rotate: [0, 2, -2, 0] }}
              transition={{ duration: 3, repeat: Infinity }}
            >
              <Sparkles className="w-4 h-4" />
              {subtitle}
            </motion.div>

            {/* Main Title */}
            <motion.h1 
              className="text-7xl md:text-9xl tracking-tight mb-8" 
              style={{ fontFamily: 'Bebas Neue, sans-serif' }}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.2, duration: 0.8 }}
            >
              {title}
            </motion.h1>

            {/* Animated Line */}
            <motion.div 
              className="w-32 h-1 bg-[#1a1a1a] mx-auto mb-8"
              animate={{ scaleX: [1, 1.2, 1] }}
              transition={{ duration: 2, repeat: Infinity }}
            />

            {/* Description */}
            <motion.p 
              className="text-xl text-[#1a1a1a]/70 max-w-2xl mx-auto leading-relaxed mb-12" 
              style={{ fontWeight: 300 }}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.4, duration: 0.8 }}
            >
              {description}
            </motion.p>

            {/* Decorative Elements */}
            <motion.div 
              className="flex justify-center gap-4 mb-12"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.6, duration: 0.8 }}
            >
              {[...Array(3)].map((_, i) => (
                <motion.div
                  key={i}
                  className="w-3 h-3 bg-[#1a1a1a]"
                  animate={{ 
                    rotate: [0, 180, 360],
                    scale: [1, 1.2, 1]
                  }}
                  transition={{ 
                    duration: 3,
                    delay: i * 0.2,
                    repeat: Infinity,
                    ease: "easeInOut"
                  }}
                />
              ))}
            </motion.div>

            {/* Back Button */}
            <Link to="/">
              <motion.button
                className="px-12 py-4 bg-[#1a1a1a] text-[#F5EFE0] text-lg tracking-wider hover:bg-[#000000] transition-colors border-2 border-[#1a1a1a] inline-flex items-center gap-3"
                whileHover={{ scale: 1.05, y: -5 }}
                whileTap={{ scale: 0.95 }}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.8, duration: 0.6 }}
              >
                <ArrowLeft className="w-5 h-5" />
                BACK TO HOME
              </motion.button>
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <Footer />
    </div>
  );
}