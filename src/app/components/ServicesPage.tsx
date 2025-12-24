import { motion } from "motion/react";
import { Link } from "react-router-dom";
import { Disc3, Headphones, TrendingUp, Camera, ArrowRight, Music, Users, Sparkles, Video } from "lucide-react";
import { Navigation } from "./Navigation";
import { Footer } from "./Footer";

export function ServicesPage() {
  const services = [
    {
      icon: <Disc3 className="w-12 h-12" />,
      title: "Record Label",
      description: "Full-service label offering artist development, management, release & distribution, and artistic direction for emerging and established talent.",
      link: "/record-label",
      features: [
        "Artist Development & Management",
        "Music Release & Distribution",
        "Artistic Direction",
        "Industry Connections"
      ]
    },
    {
      icon: <Headphones className="w-12 h-12" />,
      title: "Production Services",
      description: "Professional beat composition, instrumental & song production, beats marketplace, mixing, mastering, and audio engineering excellence.",
      link: "/production-services",
      features: [
        "Beat Composition",
        "Mixing & Mastering",
        "Audio Engineering",
        "Beats Marketplace"
      ]
    },
    {
      icon: <TrendingUp className="w-12 h-12" />,
      title: "Brands & Influencer Marketing",
      description: "Strategic brand campaigns, influencer partnerships, influencer development & management, and integrated marketing solutions.",
      link: "/brands-influencer",
      features: [
        "Brand Campaigns",
        "Influencer Partnerships",
        "Influencer Development",
        "Marketing Strategy"
      ]
    },
    {
      icon: <Camera className="w-12 h-12" />,
      title: "Caviar Studios",
      description: "Complete visual production including music videos, brand content, influencer campaigns, reels, and cinematic storytelling.",
      link: "/caviar-studios",
      features: [
        "Music Videos",
        "Brand Content",
        "Influencer Campaigns",
        "Cinematic Storytelling"
      ]
    },
  ];

  const fadeInUp = {
    initial: { opacity: 0, y: 60 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, margin: "-100px" },
    transition: { duration: 0.8, ease: "easeOut" }
  };

  const staggerContainer = {
    initial: {},
    whileInView: {
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  return (
    <div className="min-h-screen bg-[#F5EFE0]">
      <Navigation />

      {/* Hero Section */}
      <section className="pt-32 pb-24 px-6 bg-[#F5EFE0] border-b-2 border-[#1a1a1a]/20">
        <div className="max-w-7xl mx-auto">
          <motion.div 
            className="text-center"
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <motion.div 
              className="inline-block mb-6 px-6 py-2 border-2 border-[#1a1a1a]/30 text-[#1a1a1a] text-xs tracking-[0.3em] uppercase"
              whileHover={{ scale: 1.05, rotate: [0, -2, 2, 0] }}
            >
              What We Offer
            </motion.div>
            
            <h1 className="text-7xl md:text-9xl tracking-tight mb-8" style={{ fontFamily: 'Bebas Neue, sans-serif' }}>
              OUR SERVICES
            </h1>
            
            <motion.div 
              className="w-32 h-1 bg-[#1a1a1a] mx-auto mb-8"
              animate={{ scaleX: [1, 1.2, 1] }}
              transition={{ duration: 2, repeat: Infinity }}
            />
            
            <p className="text-xl text-[#1a1a1a]/70 max-w-3xl mx-auto leading-relaxed" style={{ fontWeight: 300 }}>
              From artist development to visual production, Caviar Records offers a comprehensive suite of services designed to elevate your creative vision and amplify your impact in the industry.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-32 px-6 bg-[#F5EFE0]">
        <div className="max-w-7xl mx-auto">
          <motion.div 
            className="grid md:grid-cols-2 gap-8"
            variants={staggerContainer}
            initial="initial"
            whileInView="whileInView"
            viewport={{ once: true }}
          >
            {services.map((service, index) => (
              <Link key={index} to={service.link} className="h-full block">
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
                  className="group h-full flex flex-col p-12 bg-[#D4C5A5] hover:bg-[#C4B595] border-2 border-[#1a1a1a]/20 hover:border-[#1a1a1a]/40 transition-all duration-500 relative overflow-hidden cursor-pointer"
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
                  
                  <div className="relative z-10 flex flex-col h-full">
                    <motion.div 
                      className="mb-8 text-[#1a1a1a]"
                      animate={{ rotate: [0, 360] }}
                      transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                    >
                      {service.icon}
                    </motion.div>
                    
                    <h3 className="text-3xl mb-4 tracking-wide" style={{ fontFamily: 'Bebas Neue, sans-serif', letterSpacing: '0.1em' }}>
                      {service.title}
                    </h3>
                    
                    <p className="text-sm text-[#1a1a1a]/70 leading-relaxed mb-6 min-h-[80px]" style={{ fontWeight: 300 }}>
                      {service.description}
                    </p>

                    {/* Features List */}
                    <ul className="mb-8 space-y-2 flex-grow">
                      {service.features.map((feature, idx) => (
                        <li key={idx} className="flex items-center gap-2 text-sm text-[#1a1a1a]/80" style={{ fontWeight: 300 }}>
                          <div className="w-1.5 h-1.5 bg-[#1a1a1a] rotate-45"></div>
                          {feature}
                        </li>
                      ))}
                    </ul>
                    
                    <motion.div 
                      className="flex items-center gap-2 text-[#1a1a1a] text-sm tracking-wider uppercase mt-auto"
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

      {/* Why Choose Us Section */}
      <section className="py-32 px-6 bg-[#D4C5A5] border-y-2 border-[#1a1a1a]/20">
        <div className="max-w-7xl mx-auto">
          <motion.div 
            className="text-center mb-20"
            {...fadeInUp}
          >
            <motion.div 
              className="inline-block mb-6 px-6 py-2 border-2 border-[#1a1a1a]/30 text-[#1a1a1a] text-xs tracking-[0.3em] uppercase"
              whileHover={{ scale: 1.05 }}
            >
              Why Caviar Records
            </motion.div>
            <h2 className="text-6xl md:text-8xl tracking-tight mb-6" style={{ fontFamily: 'Bebas Neue, sans-serif' }}>
              FULL-SERVICE EXCELLENCE
            </h2>
          </motion.div>

          <motion.div 
            className="grid md:grid-cols-4 gap-8"
            variants={staggerContainer}
            initial="initial"
            whileInView="whileInView"
            viewport={{ once: true }}
          >
            {[
              {
                icon: <Music className="w-10 h-10" />,
                title: "Industry Expertise",
                description: "Decades of combined experience in music production and artist development"
              },
              {
                icon: <Users className="w-10 h-10" />,
                title: "Trusted Network",
                description: "Partnerships with major labels and industry leaders worldwide"
              },
              {
                icon: <Sparkles className="w-10 h-10" />,
                title: "Creative Excellence",
                description: "Award-winning production and innovative marketing strategies"
              },
              {
                icon: <Video className="w-10 h-10" />,
                title: "Visual Storytelling",
                description: "State-of-the-art studios for music videos and brand content"
              }
            ].map((benefit, index) => (
              <motion.div
                key={index}
                variants={{
                  initial: { opacity: 0, y: 40 },
                  whileInView: { opacity: 1, y: 0 }
                }}
                whileHover={{ y: -10 }}
                className="text-center p-8 bg-[#F5EFE0] border-2 border-[#1a1a1a]/20 hover:border-[#1a1a1a] transition-all duration-300"
              >
                <motion.div 
                  className="mb-6 text-[#1a1a1a] flex justify-center"
                  animate={{ rotate: [0, 360] }}
                  transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                >
                  {benefit.icon}
                </motion.div>
                <h3 className="text-xl mb-3 tracking-wide" style={{ fontFamily: 'Bebas Neue, sans-serif', letterSpacing: '0.1em' }}>
                  {benefit.title}
                </h3>
                <p className="text-sm text-[#1a1a1a]/70" style={{ fontWeight: 300 }}>
                  {benefit.description}
                </p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-32 px-6 bg-[#1a1a1a] text-[#F5EFE0]">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-6xl md:text-8xl tracking-tight mb-8" style={{ fontFamily: 'Bebas Neue, sans-serif' }}>
              READY TO START?
            </h2>
            <p className="text-lg text-[#F5EFE0]/70 mb-12 leading-relaxed" style={{ fontWeight: 300 }}>
              Let's discuss how Caviar Records can help elevate your creative vision and amplify your impact in the industry.
            </p>
            <Link to="/contact">
              <motion.button
                className="inline-flex items-center gap-3 px-12 py-5 border-3 border-[#F5EFE0] text-[#F5EFE0] hover:bg-[#F5EFE0] hover:text-[#1a1a1a] transition-all duration-300 text-sm tracking-[0.2em] uppercase group"
                whileHover={{ scale: 1.05, rotate: [0, -2, 2, 0] }}
                whileTap={{ scale: 0.95 }}
              >
                GET IN TOUCH
                <ArrowRight className="w-5 h-5 group-hover:translate-x-2 transition-transform" />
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