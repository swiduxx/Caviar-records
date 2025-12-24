import { motion } from "motion/react";
import { Link } from "react-router-dom";
import { Sparkles, Camera, Image, Video, ArrowRight } from "lucide-react";
import { Navigation } from "./Navigation";
import { Footer } from "./Footer";

export function GalleryComingSoon() {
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
              className="inline-flex items-center gap-2 mb-8 px-6 py-2 border-2 text-[#1a1a1a] text-xs tracking-[0.3em] uppercase"
              style={{ borderColor: 'rgba(26, 26, 26, 0.3)' }}
              whileHover={{ scale: 1.05, rotate: [0, -2, 2, 0] }}
              animate={{ rotate: [0, 2, -2, 0] }}
              transition={{ duration: 3, repeat: Infinity }}
            >
              <Sparkles className="w-4 h-4" />
              Coming Soon
            </motion.div>

            {/* Main Title */}
            <motion.h1 
              className="text-7xl md:text-9xl tracking-tight mb-8" 
              style={{ fontFamily: 'Bebas Neue, sans-serif' }}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.2, duration: 0.8 }}
            >
              GALLERY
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
              Our gallery is being curated to showcase the best of Caviar Records. From behind-the-scenes moments to finished masterpieces, get ready to explore our creative journey.
            </motion.p>

            {/* Features Preview */}
            <motion.div 
              className="grid md:grid-cols-3 gap-6 max-w-3xl mx-auto mb-12"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6, duration: 0.8 }}
            >
              <motion.div 
                className="p-6 bg-[#D4C5A5] border-2 border-[#1a1a1a]/20"
                whileHover={{ scale: 1.05, borderColor: "#1a1a1a" }}
              >
                <Camera className="w-8 h-8 mb-3 mx-auto text-[#1a1a1a]" />
                <h3 className="text-lg mb-2 tracking-wider" style={{ fontFamily: 'Bebas Neue, sans-serif' }}>
                  Studio Sessions
                </h3>
                <p className="text-sm text-[#1a1a1a]/70" style={{ fontWeight: 300 }}>
                  Behind the scenes footage
                </p>
              </motion.div>

              <motion.div 
                className="p-6 bg-[#D4C5A5] border-2 border-[#1a1a1a]/20"
                whileHover={{ scale: 1.05, borderColor: "#1a1a1a" }}
              >
                <Image className="w-8 h-8 mb-3 mx-auto text-[#1a1a1a]" />
                <h3 className="text-lg mb-2 tracking-wider" style={{ fontFamily: 'Bebas Neue, sans-serif' }}>
                  Artist Portraits
                </h3>
                <p className="text-sm text-[#1a1a1a]/70" style={{ fontWeight: 300 }}>
                  Professional photography
                </p>
              </motion.div>

              <motion.div 
                className="p-6 bg-[#D4C5A5] border-2 border-[#1a1a1a]/20"
                whileHover={{ scale: 1.05, borderColor: "#1a1a1a" }}
              >
                <Video className="w-8 h-8 mb-3 mx-auto text-[#1a1a1a]" />
                <h3 className="text-lg mb-2 tracking-wider" style={{ fontFamily: 'Bebas Neue, sans-serif' }}>
                  Music Videos
                </h3>
                <p className="text-sm text-[#1a1a1a]/70" style={{ fontWeight: 300 }}>
                  Visual storytelling
                </p>
              </motion.div>
            </motion.div>

            {/* Decorative Elements */}
            <motion.div 
              className="flex justify-center gap-4 mb-12"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.8, duration: 0.8 }}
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
          </motion.div>
        </div>
      </section>

      {/* Explore More Section (Black Section) */}
      <section className="py-32 px-6 bg-[#1a1a1a] text-[#F5EFE0]">
        <div className="max-w-4xl mx-auto text-center">
          <motion.h2
            className="text-6xl md:text-8xl mb-8 tracking-tight"
            style={{ fontFamily: 'Bebas Neue, sans-serif' }}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            EXPLORE OUR
            <br />
            SERVICES
          </motion.h2>
          <motion.p
            className="text-lg text-[#F5EFE0]/70 mb-12 leading-relaxed"
            style={{ fontWeight: 300 }}
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
          >
            While our gallery is being prepared, discover what Caviar Records can do for you. From music production to visual content creation.
          </motion.p>
          <Link to="/services">
            <motion.div
              className="inline-flex items-center gap-3 px-12 py-5 border-3 border-[#F5EFE0] text-[#F5EFE0] hover:bg-[#F5EFE0] hover:text-[#1a1a1a] transition-all duration-300 text-sm tracking-[0.2em] group uppercase"
              whileHover={{ scale: 1.05, rotate: [0, -2, 2, 0] }}
              whileTap={{ scale: 0.95 }}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3 }}
            >
              VIEW SERVICES
              <ArrowRight className="w-5 h-5 group-hover:translate-x-2 transition-transform" />
            </motion.div>
          </Link>
        </div>
      </section>

      {/* Footer */}
      <Footer />
    </div>
  );
}