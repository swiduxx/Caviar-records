import { motion } from "motion/react";
import { TrendingUp, Target, BarChart3, Users, Megaphone, ArrowRight, Globe, Star, Award, MapPin } from "lucide-react";
import { Link } from "react-router-dom";
import { Navigation } from "./Navigation";
import { Footer } from "./Footer";

export function MarketingAgency() {
  const services = [
    {
      icon: <Target className="w-12 h-12" />,
      title: "Brand Strategy",
      description: "Develop comprehensive brand identities and positioning strategies that resonate with your target audience.",
      features: ["Brand Identity", "Market Research", "Competitive Analysis", "Positioning Strategy"]
    },
    {
      icon: <Megaphone className="w-12 h-12" />,
      title: "Digital Campaigns",
      description: "Create and execute high-impact digital marketing campaigns across all major platforms.",
      features: ["Social Media Marketing", "Content Creation", "Influencer Partnerships", "Paid Advertising"]
    },
    {
      icon: <BarChart3 className="w-12 h-12" />,
      title: "Analytics & Growth",
      description: "Data-driven insights and optimization strategies to maximize ROI and drive sustainable growth.",
      features: ["Performance Tracking", "A/B Testing", "Conversion Optimization", "Growth Hacking"]
    },
    {
      icon: <Users className="w-12 h-12" />,
      title: "Influencer Management",
      description: "Full-service influencer development, management, and campaign coordination.",
      features: ["Talent Development", "Brand Partnerships", "Campaign Management", "Contract Negotiation"]
    }
  ];

  return (
    <div className="min-h-screen bg-[#F5EFE0] text-[#1a1a1a]" style={{ fontFamily: 'Playfair Display, serif' }}>
      <Navigation />
      {/* Hero Section */}
      <section className="relative min-h-[60vh] flex items-center justify-center px-6 pt-32 pb-20">
        <motion.div
          className="absolute inset-0 opacity-5"
          style={{
            backgroundImage: 'radial-gradient(circle, #1a1a1a 1px, transparent 1px)',
            backgroundSize: '50px 50px'
          }}
          animate={{
            backgroundPosition: ['0% 0%', '100% 100%']
          }}
          transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
        />

        <div className="relative z-10 max-w-5xl mx-auto text-center">
          <motion.div
            className="inline-block mb-6 px-6 py-2 border-2 border-[#1a1a1a]/30 text-[#1a1a1a] text-xs tracking-[0.3em] uppercase"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
          >
            Digital Marketing Agency
          </motion.div>

          <motion.h1
            className="text-7xl md:text-9xl mb-8 tracking-tight"
            style={{ fontFamily: 'Bebas Neue, sans-serif' }}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
          >
            ELEVATE YOUR
            <br />
            <span className="text-[#B8860B]">BRAND</span>
          </motion.h1>

          <motion.p
            className="text-xl text-[#1a1a1a]/70 max-w-3xl mx-auto mb-12 leading-relaxed"
            style={{ fontWeight: 300 }}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4 }}
          >
            Strategic marketing solutions that transform artists and brands into cultural icons. From influencer development to comprehensive brand campaigns.
          </motion.p>

          <motion.div
            className="flex flex-col sm:flex-row gap-4 justify-center"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
          >
            <Link to="/contact">
              <motion.div
                className="px-10 py-4 bg-[#1a1a1a] text-[#F5EFE0] hover:bg-[#000000] transition-all duration-300 text-sm tracking-wider flex items-center justify-center gap-2 group"
                whileHover={{ scale: 1.05, y: -5 }}
                whileTap={{ scale: 0.95 }}
              >
                START YOUR CAMPAIGN
                <ArrowRight className="w-4 h-4 group-hover:translate-x-2 transition-transform" />
              </motion.div>
            </Link>
            <motion.a
              href="#services"
              className="px-10 py-4 border-2 border-[#1a1a1a] text-[#1a1a1a] hover:bg-[#1a1a1a] hover:text-[#F5EFE0] transition-all duration-300 text-sm tracking-wider"
              whileHover={{ scale: 1.05, y: -5 }}
              whileTap={{ scale: 0.95 }}
            >
              EXPLORE SERVICES
            </motion.a>
          </motion.div>
        </div>
      </section>

      {/* Influencer Roster Section - Header */}
      <section className="py-32 px-6 bg-[#D4C5A5] relative overflow-hidden">
        <motion.div 
          className="absolute top-0 left-0 w-full h-full opacity-5"
          style={{
            backgroundImage: 'url("data:image/svg+xml,%3Csvg width="60" height="60" viewBox="0 0 60 60" xmlns="http://www.w3.org/2000/svg"%3E%3Cg fill="none" fill-rule="evenodd"%3E%3Cg fill="%231a1a1a" fill-opacity="1"%3E%3Cpath d="M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z"/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")'
          }}
          animate={{ 
            backgroundPosition: ['0% 0%', '100% 100%']
          }}
          transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
        />

        <div className="max-w-7xl mx-auto relative z-10">
          <motion.div 
            className="text-center"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <motion.div 
              className="inline-block mb-6 px-6 py-2 border-2 text-[#1a1a1a] text-xs tracking-[0.3em] uppercase"
              style={{ borderColor: 'rgba(26, 26, 26, 0.3)' }}
              whileHover={{ scale: 1.05, rotate: [0, -2, 2, 0] }}
            >
              Our Network
            </motion.div>
            
            <h2 className="text-6xl md:text-8xl tracking-tight mb-6" style={{ fontFamily: 'Bebas Neue, sans-serif' }}>
              LARGEST INFLUENCER
              <br />
              <span className="text-[#B8860B]">ROSTER</span> IN MENA
            </h2>
            
            <motion.div 
              className="w-32 h-1 bg-[#1a1a1a] mx-auto mb-8"
              animate={{ scaleX: [1, 1.2, 1] }}
              transition={{ duration: 2, repeat: Infinity }}
            />
            
            <p className="text-xl text-[#1a1a1a]/70 max-w-3xl mx-auto leading-relaxed" style={{ fontWeight: 300 }}>
              We proudly manage the biggest roster of influencers and artists across the MENA region, with exceptional strength in North Africa—Morocco, Algeria, and Tunisia.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Influencer Roster Section - Regional Focus */}
      <section className="py-32 px-6 bg-[#F5EFE0] relative overflow-hidden">
        <div className="max-w-7xl mx-auto relative z-10">
          {/* Regional Focus */}
          <motion.div 
            className="grid md:grid-cols-2 gap-12 items-center"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
          >
            <motion.div 
              className="space-y-6"
              whileInView={{ x: [0, 10, 0] }}
              viewport={{ once: true }}
              transition={{ duration: 1 }}
            >
              <h3 className="text-4xl md:text-5xl tracking-tight mb-6" style={{ fontFamily: 'Bebas Neue, sans-serif' }}>
                DOMINATING
                <br />
                <span className="text-[#B8860B]">NORTH AFRICA</span>
              </h3>
              
              <p className="text-lg text-[#1a1a1a]/80 leading-relaxed" style={{ fontWeight: 300 }}>
                Our unparalleled network spans the entire MENA region, with a dominant presence in Morocco, Algeria, and Tunisia. We've built strategic partnerships with the most influential voices shaping culture and trends across North Africa.
              </p>
              
              <div className="space-y-4 pt-4">
                {[
                  { country: "Morocco", strength: "Leading Market Position" },
                  { country: "Algeria", strength: "Fastest Growing Network" },
                  { country: "Tunisia", strength: "Premium Talent Hub" }
                ].map((region, index) => (
                  <motion.div 
                    key={index}
                    className="flex items-start gap-3 p-4 bg-[#D4C5A5]/50 border-l-4 border-[#1a1a1a]"
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.1 * index }}
                    whileHover={{ x: 10, transition: { duration: 0.2 } }}
                  >
                    <MapPin className="w-5 h-5 text-[#1a1a1a] mt-1 flex-shrink-0" />
                    <div>
                      <div className="tracking-wider mb-1" style={{ fontFamily: 'Bebas Neue, sans-serif', fontSize: '1.1rem' }}>
                        {region.country}
                      </div>
                      <div className="text-sm text-[#1a1a1a]/60">
                        {region.strength}
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>

            <motion.div 
              className="space-y-6"
              whileInView={{ x: [0, -10, 0] }}
              viewport={{ once: true }}
              transition={{ duration: 1 }}
            >
              <div className="p-12 bg-[#D4C5A5] border-2 border-[#1a1a1a]/20 hover:border-[#1a1a1a] transition-all duration-500">
                <Star className="w-12 h-12 text-[#B8860B] mb-6" />
                <h4 className="text-2xl mb-4 tracking-wide" style={{ fontFamily: 'Bebas Neue, sans-serif' }}>
                  ELITE TALENT NETWORK
                </h4>
                <p className="text-sm text-[#1a1a1a]/70 leading-relaxed mb-6" style={{ fontWeight: 300 }}>
                  From emerging voices to established celebrities, our roster represents the pinnacle of influence across multiple categories:
                </p>
                <ul className="space-y-3">
                  {[
                    "Music Artists & Producers",
                    "Content Creators & Vloggers",
                    "Fashion & Lifestyle Influencers",
                    "Sports & Entertainment Personalities",
                    "Cultural & Social Advocates"
                  ].map((category, i) => (
                    <motion.li 
                      key={i} 
                      className="flex items-center gap-2 text-sm text-[#1a1a1a]/80"
                      initial={{ opacity: 0, x: -10 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: 0.1 * i }}
                    >
                      <div className="w-1.5 h-1.5 bg-[#B8860B] rotate-45"></div>
                      {category}
                    </motion.li>
                  ))}
                </ul>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-32 px-6 bg-[#D4C5A5]">
        <div className="max-w-7xl mx-auto">
          <motion.div
            className="text-center mb-20"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-6xl md:text-8xl tracking-tight mb-6" style={{ fontFamily: 'Bebas Neue, sans-serif' }}>
              OUR EXPERTISE
            </h2>
            <motion.div
              className="w-32 h-1 bg-[#1a1a1a] mx-auto"
              animate={{ scaleX: [1, 1.2, 1] }}
              transition={{ duration: 2, repeat: Infinity }}
            />
          </motion.div>

          <div className="grid md:grid-cols-2 gap-8">
            {services.map((service, index) => (
              <motion.div
                key={index}
                className="p-12 bg-[#F5EFE0] border-2 border-[#1a1a1a]/20 hover:border-[#1a1a1a] transition-all duration-500"
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ y: -10, boxShadow: "0 20px 40px rgba(26, 26, 26, 0.2)" }}
              >
                <motion.div
                  className="mb-6 text-[#1a1a1a]"
                  animate={{ rotate: [0, 360] }}
                  transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                >
                  {service.icon}
                </motion.div>
                <h3 className="text-2xl mb-4 tracking-wide" style={{ fontFamily: 'Bebas Neue, sans-serif' }}>
                  {service.title}
                </h3>
                <p className="text-sm text-[#1a1a1a]/70 leading-relaxed mb-6" style={{ fontWeight: 300 }}>
                  {service.description}
                </p>
                <ul className="space-y-2">
                  {service.features.map((feature, i) => (
                    <li key={i} className="flex items-center gap-2 text-xs text-[#1a1a1a]/60">
                      <div className="w-1.5 h-1.5 bg-[#1a1a1a] rounded-full"></div>
                      {feature}
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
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
            READY TO GROW
            <br />
            YOUR BRAND?
          </motion.h2>
          <motion.p
            className="text-lg text-[#F5EFE0]/70 mb-12 leading-relaxed"
            style={{ fontWeight: 300 }}
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
          >
            Let's create something extraordinary together. Our team is ready to transform your vision into reality.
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
              GET IN TOUCH
              <ArrowRight className="w-5 h-5 group-hover:translate-x-2 transition-transform" />
            </motion.div>
          </Link>
        </div>
      </section>
      <Footer />
    </div>
  );
}