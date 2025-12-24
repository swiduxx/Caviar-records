import { useState } from "react";
import { Menu, X, Disc3, Headphones, TrendingUp, Camera } from "lucide-react";
import { motion } from "motion/react";
import { Link } from "react-router-dom";
import { ImageWithFallback } from "./figma/ImageWithFallback";
import caviarCanOnly from "figma:asset/845b980a749aa78c0d9ae961051814336f808526.png";
import caviarTextOnly from "figma:asset/c05390c985353de049ce6eedebb5d4ec6c2d6a3c.png";

export function Navigation() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [servicesDropdownOpen, setServicesDropdownOpen] = useState(false);

  return (
    <motion.nav 
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className="fixed top-0 left-0 right-0 z-50 backdrop-blur-md shadow-lg"
      style={{ 
        backgroundColor: 'rgba(212, 197, 165, 0.95)',
        borderBottom: '2px solid rgba(26, 26, 26, 0.3)'
      }}
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <div className="flex justify-between items-center h-20">
          <Link to="/">
            <motion.div 
              className="flex items-center -space-x-8 -ml-12 cursor-pointer"
              whileHover={{ scale: 1.05 }}
              transition={{ duration: 0.5 }}
            >
              <div>
                <ImageWithFallback
                  src={caviarCanOnly}
                  alt="Caviar Can"
                  className="w-20 h-20"
                />
              </div>
              <div>
                <ImageWithFallback
                  src={caviarTextOnly}
                  alt="Caviar Records"
                  className="h-12 w-auto"
                />
              </div>
            </motion.div>
          </Link>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center gap-8">
            {/* Home Page Link */}
            <Link to="/">
              <motion.div
                className="text-sm tracking-wider text-[#1a1a1a] hover:text-[#000000] transition-colors duration-300 relative group"
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                whileHover={{ y: -2 }}
              >
                HOME PAGE
                <motion.div
                  className="absolute bottom-0 left-0 right-0 h-0.5 bg-[#1a1a1a]"
                  initial={{ scaleX: 0 }}
                  whileHover={{ scaleX: 1 }}
                  transition={{ duration: 0.3 }}
                />
              </motion.div>
            </Link>

            {/* Services with dropdown */}
            <div
              className="relative"
              onMouseEnter={() => setServicesDropdownOpen(true)}
              onMouseLeave={() => setServicesDropdownOpen(false)}
            >
              <Link to="/services">
                <motion.div
                  className="text-sm tracking-wider text-[#1a1a1a] hover:text-[#000000] transition-colors duration-300 relative group cursor-pointer"
                  initial={{ opacity: 0, y: -20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.3 }}
                  whileHover={{ y: -2 }}
                >
                  SERVICES
                  <motion.div
                    className="absolute bottom-0 left-0 right-0 h-0.5 bg-[#1a1a1a]"
                    initial={{ scaleX: 0 }}
                    whileHover={{ scaleX: 1 }}
                    transition={{ duration: 0.3 }}
                  />
                </motion.div>
              </Link>

              {/* Dropdown Menu */}
              {servicesDropdownOpen && (
                <motion.div
                  className="absolute top-full left-0 pt-4 w-80 z-50"
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.2 }}
                >
                  <div className="bg-[#F5EFE0] border-2 border-[#1a1a1a]/30 shadow-2xl">
                  <Link to="/record-label">
                    <motion.div
                      className="block px-6 py-4 border-b border-[#1a1a1a]/10 hover:bg-[#D4C5A5] transition-colors group"
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0 * 0.05 }}
                      whileHover={{ x: 5 }}
                    >
                      <div className="flex items-start gap-3">
                        <div className="text-[#1a1a1a] mt-1 opacity-60 group-hover:opacity-100 transition-opacity">
                          <Disc3 className="w-8 h-8" />
                        </div>
                        <div>
                          <div className="text-sm tracking-wider text-[#1a1a1a] mb-1" style={{ fontFamily: 'Bebas Neue, sans-serif' }}>
                            Record Label
                          </div>
                          <div className="text-xs text-[#1a1a1a]/60 leading-relaxed line-clamp-2" style={{ fontWeight: 300 }}>
                            Full-service label offering artist development, management, release & distribution
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  </Link>
                  <Link to="/production-services">
                    <motion.div
                      className="block px-6 py-4 border-b border-[#1a1a1a]/10 hover:bg-[#D4C5A5] transition-colors group"
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 1 * 0.05 }}
                      whileHover={{ x: 5 }}
                    >
                      <div className="flex items-start gap-3">
                        <div className="text-[#1a1a1a] mt-1 opacity-60 group-hover:opacity-100 transition-opacity">
                          <Headphones className="w-8 h-8" />
                        </div>
                        <div>
                          <div className="text-sm tracking-wider text-[#1a1a1a] mb-1" style={{ fontFamily: 'Bebas Neue, sans-serif' }}>
                            Production Services
                          </div>
                          <div className="text-xs text-[#1a1a1a]/60 leading-relaxed line-clamp-2" style={{ fontWeight: 300 }}>
                            Professional beat composition, mixing, mastering, and audio engineering
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  </Link>
                  <Link to="/brands-influencer">
                    <motion.div
                      className="block px-6 py-4 border-b border-[#1a1a1a]/10 hover:bg-[#D4C5A5] transition-colors group"
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 2 * 0.05 }}
                      whileHover={{ x: 5 }}
                    >
                      <div className="flex items-start gap-3">
                        <div className="text-[#1a1a1a] mt-1 opacity-60 group-hover:opacity-100 transition-opacity">
                          <TrendingUp className="w-8 h-8" />
                        </div>
                        <div>
                          <div className="text-sm tracking-wider text-[#1a1a1a] mb-1" style={{ fontFamily: 'Bebas Neue, sans-serif' }}>
                            Brands & Influencer Marketing
                          </div>
                          <div className="text-xs text-[#1a1a1a]/60 leading-relaxed line-clamp-2" style={{ fontWeight: 300 }}>
                            Strategic brand campaigns and influencer partnerships
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  </Link>
                  <Link to="/caviar-studios">
                    <motion.div
                      className="block px-6 py-4 hover:bg-[#D4C5A5] transition-colors group"
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 3 * 0.05 }}
                      whileHover={{ x: 5 }}
                    >
                      <div className="flex items-start gap-3">
                        <div className="text-[#1a1a1a] mt-1 opacity-60 group-hover:opacity-100 transition-opacity">
                          <Camera className="w-8 h-8" />
                        </div>
                        <div>
                          <div className="text-sm tracking-wider text-[#1a1a1a] mb-1" style={{ fontFamily: 'Bebas Neue, sans-serif' }}>
                            Caviar Studios
                          </div>
                          <div className="text-xs text-[#1a1a1a]/60 leading-relaxed line-clamp-2" style={{ fontWeight: 300 }}>
                            Complete visual production including music videos and brand content
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  </Link>
                  </div>
                </motion.div>
              )}
            </div>

            {/* Other menu items */}
            <Link to="/marketing-agency">
              <motion.div
                className="text-sm tracking-wider text-[#1a1a1a] hover:text-[#000000] transition-colors duration-300 relative group"
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 }}
                whileHover={{ y: -2 }}
              >
                MARKETING AGENCY
                <motion.div
                  className="absolute bottom-0 left-0 right-0 h-0.5 bg-[#1a1a1a]"
                  initial={{ scaleX: 0 }}
                  whileHover={{ scaleX: 1 }}
                  transition={{ duration: 0.3 }}
                />
              </motion.div>
            </Link>

            <Link to="/gallery">
              <motion.div
                className="text-sm tracking-wider text-[#1a1a1a] hover:text-[#000000] transition-colors duration-300 relative group"
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5 }}
                whileHover={{ y: -2 }}
              >
                GALLERY
                <motion.div
                  className="absolute bottom-0 left-0 right-0 h-0.5 bg-[#1a1a1a]"
                  initial={{ scaleX: 0 }}
                  whileHover={{ scaleX: 1 }}
                  transition={{ duration: 0.3 }}
                />
              </motion.div>
            </Link>

            <Link to="/beats">
              <motion.div
                className="text-sm tracking-wider text-[#1a1a1a] hover:text-[#000000] transition-colors duration-300 relative group"
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.6 }}
                whileHover={{ y: -2 }}
              >
                BEATS
                <motion.div
                  className="absolute bottom-0 left-0 right-0 h-0.5 bg-[#1a1a1a]"
                  initial={{ scaleX: 0 }}
                  whileHover={{ scaleX: 1 }}
                  transition={{ duration: 0.3 }}
                />
              </motion.div>
            </Link>

            <Link to="/contact">
              <motion.div
                className="text-sm tracking-wider px-6 py-2 border-2 border-[#1a1a1a] text-[#1a1a1a] hover:bg-[#1a1a1a] hover:text-[#F5EFE0] transition-all duration-300"
                whileHover={{ scale: 1.05, rotate: [0, -2, 2, 0] }}
                whileTap={{ scale: 0.95 }}
              >
                CONTACT
              </motion.div>
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <motion.button 
            className="md:hidden text-[#1a1a1a]"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            whileTap={{ scale: 0.9, rotate: 90 }}
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </motion.button>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <motion.div 
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: "auto" }}
          exit={{ opacity: 0, height: 0 }}
          className="md:hidden bg-[#F5EFE0] border-t-2 border-[#1a1a1a]/20"
        >
          <div className="px-6 py-8 space-y-6">
            <Link to="/" onClick={() => setMobileMenuOpen(false)}>
              <motion.div
                className="block text-sm tracking-wider text-[#1a1a1a] hover:text-[#000000] transition-colors"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0 }}
              >
                HOME PAGE
              </motion.div>
            </Link>
            
            <Link to="/record-label" onClick={() => setMobileMenuOpen(false)}>
              <motion.div
                className="block text-sm tracking-wider text-[#1a1a1a] hover:text-[#000000] transition-colors"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.1 }}
              >
                RECORD LABEL
              </motion.div>
            </Link>

            <Link to="/production-services" onClick={() => setMobileMenuOpen(false)}>
              <motion.div
                className="block text-sm tracking-wider text-[#1a1a1a] hover:text-[#000000] transition-colors"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.2 }}
              >
                PRODUCTION SERVICES
              </motion.div>
            </Link>

            <Link to="/brands-influencer" onClick={() => setMobileMenuOpen(false)}>
              <motion.div
                className="block text-sm tracking-wider text-[#1a1a1a] hover:text-[#000000] transition-colors"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.3 }}
              >
                BRANDS & INFLUENCER
              </motion.div>
            </Link>

            <Link to="/caviar-studios" onClick={() => setMobileMenuOpen(false)}>
              <motion.div
                className="block text-sm tracking-wider text-[#1a1a1a] hover:text-[#000000] transition-colors"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.4 }}
              >
                CAVIAR STUDIOS
              </motion.div>
            </Link>

            <Link to="/marketing-agency" onClick={() => setMobileMenuOpen(false)}>
              <motion.div
                className="block text-sm tracking-wider text-[#1a1a1a] hover:text-[#000000] transition-colors"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.5 }}
              >
                MARKETING AGENCY
              </motion.div>
            </Link>

            <Link to="/gallery" onClick={() => setMobileMenuOpen(false)}>
              <motion.div
                className="block text-sm tracking-wider text-[#1a1a1a] hover:text-[#000000] transition-colors"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.6 }}
              >
                GALLERY
              </motion.div>
            </Link>

            <Link to="/beats" onClick={() => setMobileMenuOpen(false)}>
              <motion.div
                className="block text-sm tracking-wider text-[#1a1a1a] hover:text-[#000000] transition-colors"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.7 }}
              >
                BEATS
              </motion.div>
            </Link>

            <Link to="/contact" onClick={() => setMobileMenuOpen(false)}>
              <motion.div
                className="block text-sm tracking-wider text-[#1a1a1a] hover:text-[#000000] transition-colors"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.8 }}
              >
                CONTACT
              </motion.div>
            </Link>
          </div>
        </motion.div>
      )}
    </motion.nav>
  );
}