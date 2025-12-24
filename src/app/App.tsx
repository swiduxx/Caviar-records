import { useState } from "react";
import { Menu, X, Music, Disc3, Headphones, TrendingUp, Camera, ArrowRight, Music2, Play, Download, ShoppingCart, Activity } from "lucide-react";
import { motion, useScroll, useTransform } from "motion/react";
import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import { ImageWithFallback } from "./components/figma/ImageWithFallback";
import { Gallery } from "./components/Gallery";
import { AnimatedCounter } from "./components/AnimatedCounter";
import { MarketingAgency } from "./components/MarketingAgency";
import { RecordLabel } from "./components/RecordLabel";
import { ProductionServices } from "./components/ProductionServices";
import { BrandsInfluencer } from "./components/BrandsInfluencer";
import { CaviarStudios } from "./components/CaviarStudios";
import { GalleryPage } from "./components/GalleryPage";
import { BeatsMarketplacePage } from "./components/BeatsMarketplacePage";
import { Contact } from "./components/Contact";
import { ScrollToTop } from "./components/ScrollToTop";
import { ServicesPage } from "./components/ServicesPage";
import { GalleryComingSoon } from "./components/GalleryComingSoon";
import { BeatsComingSoon } from "./components/BeatsComingSoon";
import { Footer } from "./components/Footer";
import { AboutUs } from "./components/AboutUs";
import { Privacy } from "./components/Privacy";
import { Careers } from "./components/Careers";
import caviarLogo from "figma:asset/9d97accf47c269f57a29e12d63bd04bd61dbcb33.png";
import caviarCanOnly from "figma:asset/845b980a749aa78c0d9ae961051814336f808526.png";
import caviarTextOnly from "figma:asset/c05390c985353de049ce6eedebb5d4ec6c2d6a3c.png";
import warnerMusicLogo from "figma:asset/0e970a17d83d3b622e003b83319f3af6f5b99bd0.png";
import lactovittLogo from "figma:asset/8b57ec32c213a33d88278b772d356c3f519ae558.png";
import yAfricaLogo from "figma:asset/baccc634c1893247da6bf4d678d460059ee3d55b.png";
import giorgiLogo from "figma:asset/67e326be213e9e6374b6517414a3887bed659a8a.png";
import atlanticLogo from "figma:asset/3db3df726da303f9f5830db975a1cff300782182.png";
import orangeLogo from "figma:asset/112333b533f0a9c2f3892b663a0932e50b1a3b01.png";
import snafuLogo from "figma:asset/2adf9854ffe2a52541fcc813e814ab23a6bf7000.png";
import westernUnionLogo from "figma:asset/425799f7b8b2e606c43a7a41a77d00732b656633.png";
import believeLogo from "figma:asset/f7c19e8fb38e0d313f902bab60b7bf9bae15fe55.png";
import amuseLogo from "figma:asset/9e06c8dc12d5354d0bf65a62fd08df00dc56caa8.png";
import beatBreadLogo from "figma:asset/7cbd942c8e41c66db28821a9e2e3e9cd5a49a1c3.png";

function HomePage() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [contactModalOpen, setContactModalOpen] = useState(false);
  const [servicesDropdownOpen, setServicesDropdownOpen] = useState(false);
  const { scrollY } = useScroll();
  const logoRotate = useTransform(scrollY, [0, 1000], [0, 360]);
  const logoY = useTransform(scrollY, [0, 500], [0, 200]);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const services = [
    {
      icon: <Disc3 className="w-8 h-8" />,
      title: "Record Label",
      description: "Full-service label offering artist development, management, release & distribution, and artistic direction for emerging and established talent.",
      link: "/record-label"
    },
    {
      icon: <Headphones className="w-8 h-8" />,
      title: "Production Services",
      description: "Professional beat composition, instrumental & song production, beats marketplace, mixing, mastering, and audio engineering excellence.",
      link: "/production-services"
    },
    {
      icon: <TrendingUp className="w-8 h-8" />,
      title: "Brands & Influencer Marketing",
      description: "Strategic brand campaigns, influencer partnerships, influencer development & management, and integrated marketing solutions.",
      link: "/brands-influencer"
    },
    {
      icon: <Camera className="w-8 h-8" />,
      title: "Caviar Studios",
      description: "Complete visual production including music videos, brand content, influencer campaigns, reels, and cinematic storytelling.",
      link: "/caviar-studios"
    },
  ];

  const fadeInUp = {
    initial: { opacity: 0, y: 60 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, margin: "-100px" },
    transition: { duration: 0.8, ease: "easeOut" }
  };

  const fadeInLeft = {
    initial: { opacity: 0, x: -100 },
    whileInView: { opacity: 1, x: 0 },
    viewport: { once: true },
    transition: { duration: 0.8, ease: "easeOut" }
  };

  const fadeInRight = {
    initial: { opacity: 0, x: 100 },
    whileInView: { opacity: 1, x: 0 },
    viewport: { once: true },
    transition: { duration: 0.8, ease: "easeOut" }
  };

  const staggerContainer = {
    initial: {},
    whileInView: {
      transition: {
        staggerChildren: 0.15
      }
    },
    viewport: { once: true }
  };

  return (
    <div className="min-h-screen bg-[#F5EFE0] text-[#1a1a1a] overflow-x-hidden relative" style={{ fontFamily: 'Playfair Display, serif' }}>
      {/* Animated Background Elements */}
      <motion.div
        className="fixed top-20 right-10 opacity-5 pointer-events-none z-0"
        animate={{ 
          rotate: [0, 360],
          scale: [1, 1.1, 1]
        }}
        transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
      >
        <Music className="w-64 h-64 text-[#B8860B]" />
      </motion.div>

      <motion.div
        className="fixed bottom-20 left-10 opacity-5 pointer-events-none z-0"
        animate={{ 
          rotate: [360, 0],
          y: [0, -20, 0]
        }}
        transition={{ duration: 15, repeat: Infinity, ease: "easeInOut" }}
      >
        <Disc3 className="w-48 h-48 text-[#B8860B]" />
      </motion.div>

      {/* Navigation */}
      <motion.nav 
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className="fixed top-0 left-0 right-0 z-50 bg-[#D4C5A5]/95 backdrop-blur-md border-b-2 border-[#B8860B]/30 shadow-lg"
      >
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <div className="flex justify-between items-center h-20">
            <Link to="/" onClick={scrollToTop}>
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
              <Link to="/" onClick={scrollToTop}>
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
                  transition={{ delay: 0.4 }}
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
                  transition={{ delay: 0.5 }}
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
              <Link to="/">
                <motion.div
                  className="block text-sm tracking-wider text-[#1a1a1a] hover:text-[#000000] transition-colors"
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0 }}
                  onClick={() => setMobileMenuOpen(false)}
                >
                  HOME PAGE
                </motion.div>
              </Link>
              {['SERVICES', 'MARKETING AGENCY'].map((item, index) => (
                <motion.a
                  key={item}
                  href={`#${item.toLowerCase().replace(/ /g, '-')}`}
                  className="block text-sm tracking-wider text-[#1a1a1a] hover:text-[#000000] transition-colors"
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: (index + 1) * 0.1 }}
                  onClick={() => setMobileMenuOpen(false)}
                >
                  {item}
                </motion.a>
              ))}
              <Link to="/beats" onClick={() => setMobileMenuOpen(false)}>
                <motion.div
                  className="block text-sm tracking-wider text-[#1a1a1a] hover:text-[#000000] transition-colors"
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.3 }}
                >
                  BEATS
                </motion.div>
              </Link>
              <Link to="/gallery" onClick={() => setMobileMenuOpen(false)}>
                <motion.div
                  className="block text-sm tracking-wider text-[#1a1a1a] hover:text-[#000000] transition-colors"
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.4 }}
                >
                  GALLERY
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

      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20 px-6">
        {/* Decorative vintage elements */}
        <motion.div
          className="absolute inset-0 opacity-10"
          style={{
            backgroundImage: 'radial-gradient(circle, #1a1a1a 1px, transparent 1px)',
            backgroundSize: '50px 50px'
          }}
          animate={{
            backgroundPosition: ['0% 0%', '100% 100%']
          }}
          transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
        />

        <div className="relative z-10 max-w-7xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="mb-8"
          >
            <ImageWithFallback
              src={caviarLogo}
              alt="Caviar Records"
              className="w-[350px] md:w-[500px] lg:w-[650px] max-w-full mx-auto"
            />
          </motion.div>

          <motion.div
            className="flex items-center justify-center gap-4 mb-8"
            initial={{ opacity: 0, scale: 0 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.5 }}
          >
            <motion.div
              className="h-1 w-24 bg-[#1a1a1a]"
              animate={{ scaleX: [1, 1.2, 1] }}
              transition={{ duration: 2, repeat: Infinity }}
            />
            <motion.div
              className="h-1 w-24 bg-[#1a1a1a]"
              animate={{ scaleX: [1, 1.2, 1] }}
              transition={{ duration: 2, repeat: Infinity, delay: 1 }}
            />
          </motion.div>

          <motion.p
            className="text-lg md:text-xl text-[#1a1a1a]/70 mb-12 max-w-2xl mx-auto leading-relaxed"
            style={{ fontWeight: 300 }}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.7 }}
          >
            Where artistry meets excellence. Cultivating careers, distributing globally, and crafting unforgettable experiences since 2024.
          </motion.p>

          <motion.div
            className="flex flex-col sm:flex-row gap-4 justify-center"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.9 }}
          >
            <Link to="/contact">
              <motion.div 
                className="px-10 py-4 bg-[#1a1a1a] text-[#F5EFE0] hover:bg-[#000000] transition-all duration-300 text-sm tracking-wider flex items-center justify-center gap-2 group shadow-lg"
                whileHover={{ scale: 1.05, y: -5, boxShadow: "0 10px 30px rgba(26, 26, 26, 0.3)" }}
                whileTap={{ scale: 0.95 }}
              >
                SUBMIT MUSIC
                <ArrowRight className="w-4 h-4 group-hover:translate-x-2 transition-transform" />
              </motion.div>
            </Link>
            <Link to="/services">
              <motion.div 
                className="px-10 py-4 border-2 border-[#1a1a1a] text-[#1a1a1a] hover:bg-[#1a1a1a] hover:text-[#F5EFE0] transition-all duration-300 text-sm tracking-wider flex items-center justify-center gap-2"
                whileHover={{ scale: 1.05, y: -5 }}
                whileTap={{ scale: 0.95 }}
              >
                EXPLORE SERVICES
              </motion.div>
            </Link>
          </motion.div>

          {/* Floating Musical Notes Animation */}
          <div className="absolute inset-0 pointer-events-none">
            {[...Array(6)].map((_, i) => (
              <motion.div
                key={i}
                className="absolute text-[#1a1a1a] opacity-20"
                style={{
                  left: `${Math.random() * 100}%`,
                  top: `${Math.random() * 100}%`,
                }}
                animate={{
                  y: [0, -100, 0],
                  rotate: [0, 360],
                  opacity: [0.1, 0.3, 0.1]
                }}
                transition={{
                  duration: 5 + Math.random() * 5,
                  repeat: Infinity,
                  delay: i * 0.5
                }}
              >
                <Music2 className="w-8 h-8" />
              </motion.div>
            ))}
          </div>
        </div>

        {/* Scroll indicator */}
        <motion.div 
          className="absolute bottom-12 left-1/2 -translate-x-1/2 z-10"
          animate={{ y: [0, 15, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          <div className="flex flex-col items-center gap-2">
            <div className="w-px h-16 bg-gradient-to-b from-[#1a1a1a] to-transparent"></div>
            <span className="text-xs tracking-wider text-[#1a1a1a]/60 uppercase">Scroll</span>
          </div>
        </motion.div>
      </section>

      {/* Philosophy Section */}
      <section className="py-32 px-6 bg-[#D4C5A5] relative overflow-hidden">
        <motion.div 
          className="absolute top-0 right-0 w-1/2 h-full opacity-10"
          style={{
            backgroundImage: 'url("data:image/svg+xml,%3Csvg width="60" height="60" viewBox="0 0 60 60" xmlns="http://www.w3.org/2000/svg"%3E%3Cg fill="none" fill-rule="evenodd"%3E%3Cg fill="%232C3E50" fill-opacity="1"%3E%3Cpath d="M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z"/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")'
          }}
          animate={{ 
            backgroundPosition: ['0% 0%', '100% 100%']
          }}
          transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
        />
        
        <div className="max-w-6xl mx-auto relative z-10">
          <div className="grid lg:grid-cols-2 gap-20 items-center">
            <motion.div {...fadeInLeft}>
              <motion.div
                className="inline-block mb-6 px-6 py-2 border-2 border-[#1a1a1a]/30 text-[#1a1a1a] text-xs tracking-[0.3em] uppercase"
                whileHover={{ scale: 1.05 }}
              >
                Our Philosophy
              </motion.div>
              <motion.h2 
                className="text-6xl md:text-8xl mb-8 tracking-tight leading-tight" 
                style={{ fontFamily: 'Bebas Neue, sans-serif' }}
                animate={{ 
                  textShadow: [
                    "0 0 0px rgba(26, 26, 26, 0)",
                    "0 0 10px rgba(26, 26, 26, 0.1)",
                    "0 0 0px rgba(26, 26, 26, 0)"
                  ]
                }}
                transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
              >
                EXCELLENCE
                <br />IN EVERY
                <br />
                <span className="text-[#1a1a1a]">NOTE</span>
              </motion.h2>
            </motion.div>

            <motion.div 
              className="space-y-6"
              {...fadeInRight}
            >
              <motion.p 
                className="text-lg text-[#1a1a1a]/80 leading-relaxed" 
                style={{ fontWeight: 300 }}
                whileInView={{ opacity: [0, 1] }}
                viewport={{ once: true }}
                transition={{ duration: 1 }}
              >
                Caviar Records represents the pinnacle of music industry services. Like the delicacy that inspires our name, we believe in rare quality, careful curation, and an uncompromising commitment to excellence.
              </motion.p>
              <motion.p 
                className="text-lg text-[#1a1a1a]/80 leading-relaxed" 
                style={{ fontWeight: 300 }}
                whileInView={{ opacity: [0, 1] }}
                viewport={{ once: true }}
                transition={{ duration: 1, delay: 0.2 }}
              >
                We don't just release music—we create legacies.
              </motion.p>
              
              <motion.div 
                className="flex items-center gap-4 pt-4"
                whileHover={{ x: 10 }}
                transition={{ duration: 0.3 }}
              >
                <motion.div 
                  className="w-16 h-1 bg-[#1a1a1a]"
                  animate={{ scaleX: [1, 1.3, 1] }}
                  transition={{ duration: 2, repeat: Infinity }}
                />
                <span className="text-sm text-[#1a1a1a] tracking-wider uppercase">Since 2024</span>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-32 px-6 bg-[#F5EFE0] relative">
        <div className="max-w-7xl mx-auto">
          <motion.div 
            className="text-center mb-20"
            {...fadeInUp}
          >
            <motion.div 
              className="inline-block mb-6 px-6 py-2 border-2 border-[#1a1a1a]/30 text-[#1a1a1a] text-xs tracking-[0.3em] uppercase"
              style={{ borderColor: 'rgba(26, 26, 26, 0.3)' }}
              whileHover={{ scale: 1.05, rotate: [0, -2, 2, 0] }}
            >
              What We Offer
            </motion.div>
            <h2 className="text-6xl md:text-8xl tracking-tight mb-6" style={{ fontFamily: 'Bebas Neue, sans-serif' }}>
              OUR SERVICES
            </h2>
            <motion.div 
              className="w-32 h-1 bg-[#1a1a1a] mx-auto"
              animate={{ scaleX: [1, 1.2, 1] }}
              transition={{ duration: 2, repeat: Infinity }}
            />
          </motion.div>

          <motion.div 
            className="grid md:grid-cols-2 gap-8"
            variants={staggerContainer}
            initial="initial"
            whileInView="whileInView"
            viewport={{ once: true }}
          >
            {services.map((service, index) => (
              <Link key={index} to={service.link} className="block">
                <motion.div
                  variants={{
                    initial: { opacity: 0, y: 50, rotate: -5 },
                    whileInView: { opacity: 1, y: 0, rotate: 0 }
                  }}
                  transition={{ duration: 0.6 }}
                  whileHover={{ 
                    y: -15, 
                    rotate: [0, -2, 2, 0],
                    boxShadow: "0 20px 40px rgba(26, 26, 26, 0.2)",
                    transition: { duration: 0.3 } 
                  }}
                  className="group p-12 bg-[#D4C5A5] hover:bg-[#C4B595] border-2 border-[#1a1a1a]/20 hover:border-[#1a1a1a]/40 transition-all duration-500 relative overflow-hidden cursor-pointer"
                >
                  {/* Animated corner decorations */}
                  <motion.div 
                    className="absolute top-4 left-4 w-8 h-8 border-l-2 border-t-2 border-[#1a1a1a]/30"
                    whileHover={{ scale: 1.2 }}
                  />
                  <motion.div 
                    className="absolute top-4 right-4 w-8 h-8 border-r-2 border-t-2 border-[#1a1a1a]/30"
                    whileHover={{ scale: 1.2 }}
                  />
                  <motion.div 
                    className="absolute bottom-4 left-4 w-8 h-8 border-l-2 border-b-2 border-[#1a1a1a]/30"
                    whileHover={{ scale: 1.2 }}
                  />
                  <motion.div 
                    className="absolute bottom-4 right-4 w-8 h-8 border-r-2 border-b-2 border-[#1a1a1a]/30"
                    whileHover={{ scale: 1.2 }}
                  />
                  
                  <div className="relative z-10">
                    <motion.div 
                      className="mb-8 text-[#1a1a1a]"
                      animate={{ rotate: [0, 360] }}
                      transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                    >
                      {service.icon}
                    </motion.div>
                    <h3 className="text-2xl mb-4 tracking-wide" style={{ fontFamily: 'Bebas Neue, sans-serif', letterSpacing: '0.1em' }}>
                      {service.title}
                    </h3>
                    <p className="text-sm text-[#1a1a1a]/70 leading-relaxed mb-6" style={{ fontWeight: 300 }}>
                      {service.description}
                    </p>
                    <motion.div 
                      className="flex items-center gap-2 text-[#1a1a1a] text-sm tracking-wider uppercase"
                      initial={{ x: 0 }}
                      whileHover={{ x: 10 }}
                    >
                      Learn More
                      <ArrowRight className="w-4 h-4" />
                    </motion.div>
                  </div>
                </motion.div>
              </Link>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Partners Section */}
      <section className="py-32 px-6 bg-[#D4C5A5] border-y-2 border-[#1a1a1a]/20 overflow-hidden">
        <div className="max-w-7xl mx-auto">
          <motion.div 
            className="text-center mb-20"
            {...fadeInUp}
          >
            <motion.div 
              className="inline-block mb-6 px-6 py-2 border-2 border-[#1a1a1a]/30 text-[#1a1a1a] text-xs tracking-[0.3em] uppercase"
              whileHover={{ scale: 1.05 }}
            >
              Trusted By
            </motion.div>
            <h2 className="text-5xl md:text-7xl tracking-tight mb-6" style={{ fontFamily: 'Bebas Neue, sans-serif' }}>
              Proud to Have Empowered
            </h2>
            <p className="text-[#1a1a1a]/70 max-w-2xl mx-auto" style={{ fontWeight: 300 }}>
              Collaborating with industry leaders to deliver exceptional results
            </p>
          </motion.div>

          {/* Infinite Scrolling Logo Marquee */}
          <div className="relative">
            <motion.div
              className="flex gap-12 items-center"
              animate={{
                x: [0, -2400]
              }}
              transition={{
                x: {
                  repeat: Infinity,
                  repeatType: "loop",
                  duration: 40,
                  ease: "linear"
                }
              }}
            >
              {/* First set of partners */}
              {[
                { type: "image", src: westernUnionLogo, name: "Western Union" },
                { type: "image", src: warnerMusicLogo, name: "Warner Music Group" },
                { type: "image", src: lactovittLogo, name: "Lactovitt" },
                { type: "image", src: atlanticLogo, name: "Atlantic Records UK" },
                { type: "image", src: giorgiLogo, name: "Giorgi" },
                { type: "image", src: snafuLogo, name: "SNAFU" },
                { type: "image", src: orangeLogo, name: "Orange" },
                { type: "image", src: yAfricaLogo, name: "Y'Africa" },
                { type: "image", src: believeLogo, name: "Believe" },
                { type: "image", src: amuseLogo, name: "Amuse" },
                { type: "image", src: beatBreadLogo, name: "BeatBread" }
              ].map((partner, index) => (
                <motion.div
                  key={`first-${index}`}
                  className="flex-shrink-0 flex items-center justify-center px-12 py-8 bg-[#F5EFE0] border-2 border-[#1a1a1a]/20 hover:border-[#1a1a1a] transition-all duration-500 group min-w-[240px] h-[120px]"
                  whileHover={{ 
                    scale: 1.1, 
                    rotate: [0, -5, 5, 0],
                    boxShadow: "0 10px 20px rgba(26, 26, 26, 0.15)",
                    transition: { duration: 0.3 } 
                  }}
                >
                  {partner.type === "image" ? (
                    <img 
                      src={partner.src} 
                      alt={partner.name}
                      className="h-16 w-auto object-contain grayscale opacity-60 group-hover:grayscale-0 group-hover:opacity-100 transition-all duration-500"
                      style={{ 
                        mixBlendMode: 'multiply',
                        filter: 'contrast(1.2) brightness(0.9)'
                      }}
                    />
                  ) : (
                    <span 
                      className="text-[#1a1a1a]/50 group-hover:text-[#1a1a1a] transition-colors text-sm text-center uppercase tracking-wider whitespace-nowrap"
                      style={{ fontFamily: 'Bebas Neue, sans-serif' }}
                    >
                      {partner.name}
                    </span>
                  )}
                </motion.div>
              ))}
              {/* Duplicate set for seamless loop */}
              {[
                { type: "image", src: westernUnionLogo, name: "Western Union" },
                { type: "image", src: warnerMusicLogo, name: "Warner Music Group" },
                { type: "image", src: lactovittLogo, name: "Lactovitt" },
                { type: "image", src: atlanticLogo, name: "Atlantic Records UK" },
                { type: "image", src: giorgiLogo, name: "Giorgi" },
                { type: "image", src: snafuLogo, name: "SNAFU" },
                { type: "image", src: orangeLogo, name: "Orange" },
                { type: "image", src: yAfricaLogo, name: "Y'Africa" },
                { type: "image", src: believeLogo, name: "Believe" },
                { type: "image", src: amuseLogo, name: "Amuse" },
                { type: "image", src: beatBreadLogo, name: "BeatBread" }
              ].map((partner, index) => (
                <motion.div
                  key={`second-${index}`}
                  className="flex-shrink-0 flex items-center justify-center px-12 py-8 bg-[#F5EFE0] border-2 border-[#1a1a1a]/20 hover:border-[#1a1a1a] transition-all duration-500 group min-w-[240px] h-[120px]"
                  whileHover={{ 
                    scale: 1.1, 
                    rotate: [0, -5, 5, 0],
                    boxShadow: "0 10px 20px rgba(26, 26, 26, 0.15)",
                    transition: { duration: 0.3 } 
                  }}
                >
                  {partner.type === "image" ? (
                    <img 
                      src={partner.src} 
                      alt={partner.name}
                      className="h-16 w-auto object-contain grayscale opacity-60 group-hover:grayscale-0 group-hover:opacity-100 transition-all duration-500"
                      style={{ 
                        mixBlendMode: 'multiply',
                        filter: 'contrast(1.2) brightness(0.9)'
                      }}
                    />
                  ) : (
                    <span 
                      className="text-[#1a1a1a]/50 group-hover:text-[#1a1a1a] transition-colors text-sm text-center uppercase tracking-wider whitespace-nowrap"
                      style={{ fontFamily: 'Bebas Neue, sans-serif' }}
                    >
                      {partner.name}
                    </span>
                  )}
                </motion.div>
              ))}
            </motion.div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-32 px-6 bg-[#F5EFE0] relative overflow-hidden">
        <motion.div 
          className="absolute left-0 top-0 w-full h-full opacity-5"
          animate={{ 
            backgroundPosition: ['0% 0%', '100% 100%']
          }}
          transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
          style={{
            backgroundImage: 'radial-gradient(circle, #1a1a1a 2px, transparent 2px)',
            backgroundSize: '40px 40px'
          }}
        />
        
        <div className="max-w-6xl mx-auto relative z-10">
          {/* Header */}
          <motion.div 
            className="text-center mb-16"
            {...fadeInUp}
          >
            <motion.div 
              className="inline-block mb-6 px-6 py-2 border-2 border-[#1a1a1a]/30 text-[#1a1a1a] text-xs tracking-[0.3em] uppercase"
              whileHover={{ scale: 1.05 }}
            >
              By The Numbers
            </motion.div>
            <h2 className="text-6xl md:text-8xl tracking-tight mb-6" style={{ fontFamily: 'Bebas Neue, sans-serif' }}>
              STATISTICS
            </h2>
            <p className="text-[#1a1a1a]/70 max-w-2xl mx-auto" style={{ fontWeight: 300 }}>
              Our impact in the music industry speaks for itself
            </p>
          </motion.div>

          <motion.div 
            className="grid md:grid-cols-3 gap-8"
            variants={staggerContainer}
            initial="initial"
            whileInView="whileInView"
            viewport={{ once: true }}
          >
            {[
              { value: 100, duration: 7, suffix: "+", label: "Releases Distributed" },
              { value: 200, duration: 9, suffix: "M+", label: "Total Views", formatter: (v: number) => Math.floor(v).toString() },
              { 
                value: 1000000000, 
                duration: 12, 
                label: "Beat Production Streams", 
                dynamicSuffix: true,
                formatter: (v: number) => {
                  if (v >= 1000000000) {
                    return Math.floor(v / 1000000000).toString() + "B+";
                  } else if (v >= 1000000) {
                    return Math.floor(v / 1000000).toString() + "M";
                  } else {
                    return Math.floor(v).toString();
                  }
                }
              }
            ].map((stat, index) => (
              <motion.div
                key={index}
                className="text-center p-12 bg-[#D4C5A5] border-2 border-[#1a1a1a]/30 relative overflow-hidden"
                variants={{
                  initial: { opacity: 0, scale: 0.8, rotate: -10 },
                  whileInView: { opacity: 1, scale: 1, rotate: 0 }
                }}
                whileHover={{ 
                  scale: 1.05,
                  borderColor: "#1a1a1a",
                  boxShadow: "0 15px 30px rgba(26, 26, 26, 0.2)",
                  transition: { duration: 0.3 }
                }}
              >
                <motion.div
                  className="absolute inset-0 bg-[#1a1a1a]/5"
                  initial={{ scale: 0, opacity: 0 }}
                  whileHover={{ scale: 2, opacity: 1 }}
                  transition={{ duration: 0.5 }}
                />
                <AnimatedCounter 
                  value={stat.value}
                  duration={stat.duration}
                  suffix={stat.suffix}
                  formatter={stat.formatter}
                  index={index}
                  dynamicSuffix={stat.dynamicSuffix}
                />
                <div className="text-sm tracking-wider text-[#1a1a1a]/70 uppercase relative z-10">
                  {stat.label}
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-32 px-6 bg-[#1a1a1a] text-[#F5EFE0]">
        <div className="max-w-4xl mx-auto text-center">
          <motion.h2
            className="text-6xl md:text-8xl mb-8 tracking-tight"
            style={{ fontFamily: 'Bebas Neue, sans-serif' }}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            READY TO MAKE
            <br />
            MUSIC HISTORY?
          </motion.h2>
          <motion.p
            className="text-lg text-[#F5EFE0]/70 mb-12 leading-relaxed"
            style={{ fontWeight: 300 }}
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
          >
            Join the Caviar Records family and experience the luxury of professional music services. Let's create something extraordinary together.
          </motion.p>
          <Link to="/contact">
            <motion.div
              className="inline-flex items-center gap-3 px-12 py-5 border-3 border-[#F5EFE0] text-[#F5EFE0] hover:bg-[#F5EFE0] hover:text-[#1a1a1a] transition-all duration-300 text-sm tracking-[0.2em] group uppercase"
              whileHover={{ scale: 1.05, rotate: [0, -2, 2, 0] }}
              whileTap={{ scale: 0.95 }}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3 }}
            >
              GET STARTED
              <ArrowRight className="w-5 h-5 group-hover:translate-x-2 transition-transform" />
            </motion.div>
          </Link>
        </div>
      </section>

      {/* Contact Modal */}
      {contactModalOpen && (
        <motion.div
          className="fixed inset-0 z-[100] flex items-center justify-center px-6"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          {/* Backdrop */}
          <motion.div
            className="absolute inset-0 bg-[#1a1a1a]/90 backdrop-blur-md"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            onClick={() => setContactModalOpen(false)}
          />

          {/* Modal Content */}
          <motion.div
            className="relative z-10 w-full max-w-5xl max-h-[90vh] overflow-y-auto bg-[#F5EFE0] border-4 border-[#1a1a1a] shadow-2xl"
            initial={{ scale: 0.8, opacity: 0, y: 100 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            transition={{ type: "spring", damping: 25, stiffness: 200 }}
          >
            {/* Close Button */}
            <motion.button
              className="absolute top-6 right-6 w-12 h-12 flex items-center justify-center bg-[#1a1a1a] text-[#F5EFE0] hover:bg-[#000000] transition-colors z-20"
              onClick={() => setContactModalOpen(false)}
              whileHover={{ scale: 1.1, rotate: 90 }}
              whileTap={{ scale: 0.9 }}
            >
              <X className="w-6 h-6" />
            </motion.button>

            <div className="py-20 px-6 md:px-12">
              <motion.div 
                className="text-center mb-16"
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
              >
                <h2 className="text-6xl md:text-9xl mb-8 tracking-tight" style={{ fontFamily: 'Bebas Neue, sans-serif' }}>
                  LET'S CREATE
                  <br />
                  TOGETHER
                </h2>
                <motion.div 
                  className="w-32 h-1 bg-[#1a1a1a] mx-auto mb-8"
                  animate={{ scaleX: [1, 1.3, 1] }}
                  transition={{ duration: 2, repeat: Infinity }}
                />
                <p className="text-lg text-[#1a1a1a]/70 max-w-2xl mx-auto leading-relaxed" style={{ fontWeight: 300 }}>
                  Whether you're an artist seeking representation or a brand requiring our expertise, we'd be delighted to hear from you.
                </p>
              </motion.div>

              <motion.div 
                className="grid md:grid-cols-3 gap-8 mb-16"
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
              >
                {[
                  { title: "Artists", desc: "Submit your work", email: "artists@caviarrecords.com" },
                  { title: "Services", desc: "Inquire about offerings", email: "services@caviarrecords.com" },
                  { title: "Studios", desc: "Book production time", email: "studios@caviarrecords.com" }
                ].map((contact, index) => (
                  <motion.div
                    key={index}
                    className="p-10 bg-[#D4C5A5] border-2 border-[#1a1a1a]/20 text-center group hover:border-[#1a1a1a] transition-all duration-500"
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.4 + index * 0.1 }}
                    whileHover={{ y: -10, boxShadow: "0 15px 30px rgba(44, 62, 80, 0.2)" }}
                  >
                    <h3 className="text-lg mb-4 tracking-wider uppercase" style={{ fontFamily: 'Bebas Neue, sans-serif' }}>
                      {contact.title}
                    </h3>
                    <p className="text-xs text-[#1a1a1a]/60 mb-6 uppercase tracking-wider" style={{ fontWeight: 300 }}>
                      {contact.desc}
                    </p>
                    <motion.a 
                      href={`mailto:${contact.email}`} 
                      className="text-sm text-[#1a1a1a] hover:text-[#000000] transition-colors tracking-wide"
                      whileHover={{ scale: 1.05 }}
                    >
                      {contact.email}
                    </motion.a>
                  </motion.div>
                ))}
              </motion.div>

              <motion.div 
                className="text-center"
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.7 }}
              >
                <motion.a 
                  href="mailto:info@caviarrecords.com" 
                  className="inline-flex items-center gap-3 px-12 py-5 border-3 border-[#1a1a1a] text-[#1a1a1a] hover:bg-[#1a1a1a] hover:text-[#F5EFE0] transition-all duration-300 text-sm tracking-[0.2em] group uppercase"
                  whileHover={{ scale: 1.05, rotate: [0, -2, 2, 0], boxShadow: "0 15px 30px rgba(26, 26, 26, 0.2)" }}
                  whileTap={{ scale: 0.95 }}
                >
                  GET IN TOUCH
                  <ArrowRight className="w-5 h-5 group-hover:translate-x-2 transition-transform" />
                </motion.a>
              </motion.div>
            </div>
          </motion.div>
        </motion.div>
      )}

      {/* Footer */}
      <Footer />
    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/services" element={<ServicesPage />} />
        <Route path="/marketing-agency" element={<MarketingAgency />} />
        <Route path="/record-label" element={<RecordLabel />} />
        <Route path="/production-services" element={<ProductionServices />} />
        <Route path="/brands-influencer" element={<BrandsInfluencer />} />
        <Route path="/caviar-studios" element={<CaviarStudios />} />
        <Route path="/gallery" element={<GalleryComingSoon />} />
        <Route path="/beats" element={<BeatsComingSoon />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/about" element={<AboutUs />} />
        <Route path="/privacy" element={<Privacy />} />
        <Route path="/careers" element={<Careers />} />
      </Routes>
    </BrowserRouter>
  );
}