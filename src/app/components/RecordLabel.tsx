import { motion } from "motion/react";
import { Disc3, Users, TrendingUp, Award, Globe, Mic2, ArrowRight } from "lucide-react";
import { Navigation } from "./Navigation";
import { Footer } from "./Footer";

export function RecordLabel() {
  const offerings = [
    {
      icon: <Users className="w-12 h-12" />,
      title: "Artist Development",
      description: "Comprehensive artist coaching, image consulting, and career strategy planning to transform raw talent into industry-ready professionals."
    },
    {
      icon: <Globe className="w-12 h-12" />,
      title: "Global Distribution",
      description: "Worldwide music distribution across all major platforms including Spotify, Apple Music, YouTube Music, Amazon Music, and 150+ digital stores."
    },
    {
      icon: <TrendingUp className="w-12 h-12" />,
      title: "Marketing & Promotion",
      description: "Strategic marketing campaigns, playlist pitching, social media management, and PR services to maximize your music's reach."
    },
    {
      icon: <Award className="w-12 h-12" />,
      title: "A&R Services",
      description: "Professional talent scouting, creative direction, and project management to ensure every release meets industry standards."
    }
  ];

  const benefits = [
    "Royalty collection & transparent reporting",
    "Professional music video production",
    "Playlist placement & curation",
    "Tour & live performance support",
    "Sync licensing opportunities",
    "Industry connections & networking"
  ];

  return (
    <div className="min-h-screen bg-[#F5EFE0] text-[#1a1a1a]" style={{ fontFamily: 'Playfair Display, serif' }}>
      <Navigation />
      {/* Hero Section */}
      <section className="relative min-h-[70vh] flex items-center justify-center px-6 pt-32 pb-20">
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
            className="inline-flex items-center justify-center mb-6"
            initial={{ opacity: 0, scale: 0 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2 }}
          >
            <Disc3 className="w-16 h-16 text-[#1a1a1a]" />
          </motion.div>

          <motion.h1
            className="text-7xl md:text-9xl mb-8 tracking-tight"
            style={{ fontFamily: 'Bebas Neue, sans-serif' }}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
          >
            RECORD
            <br />
            <span className="text-[#B8860B]">LABEL</span>
          </motion.h1>

          <motion.p
            className="text-xl text-[#1a1a1a]/70 max-w-3xl mx-auto mb-12 leading-relaxed"
            style={{ fontWeight: 300 }}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4 }}
          >
            Full-service record label offering artist development, management, global distribution, and creative direction for emerging and established talent.
          </motion.p>
        </div>
      </section>

      {/* What We Offer */}
      <section className="py-32 px-6 bg-[#D4C5A5]">
        <div className="max-w-7xl mx-auto">
          <motion.div
            className="text-center mb-20"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-6xl md:text-8xl tracking-tight mb-6" style={{ fontFamily: 'Bebas Neue, sans-serif' }}>
              WHAT WE OFFER
            </h2>
            <motion.div
              className="w-32 h-1 bg-[#1a1a1a] mx-auto"
              animate={{ scaleX: [1, 1.2, 1] }}
              transition={{ duration: 2, repeat: Infinity }}
            />
          </motion.div>

          <div className="grid md:grid-cols-2 gap-8">
            {offerings.map((offering, index) => (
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
                  {offering.icon}
                </motion.div>
                <h3 className="text-2xl mb-4 tracking-wide" style={{ fontFamily: 'Bebas Neue, sans-serif' }}>
                  {offering.title}
                </h3>
                <p className="text-sm text-[#1a1a1a]/70 leading-relaxed" style={{ fontWeight: 300 }}>
                  {offering.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-32 px-6 bg-[#F5EFE0]">
        <div className="max-w-5xl mx-auto">
          <motion.div
            className="text-center mb-16"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-6xl md:text-8xl tracking-tight mb-6" style={{ fontFamily: 'Bebas Neue, sans-serif' }}>
              LABEL BENEFITS
            </h2>
            <p className="text-[#1a1a1a]/70 max-w-2xl mx-auto" style={{ fontWeight: 300 }}>
              Everything you need to build a successful music career
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-6">
            {benefits.map((benefit, index) => (
              <motion.div
                key={index}
                className="flex items-center gap-4 p-6 bg-[#D4C5A5] border-2 border-[#1a1a1a]/20"
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ x: 10, borderColor: "#1a1a1a" }}
              >
                <div className="w-2 h-2 bg-[#1a1a1a] rounded-full flex-shrink-0" />
                <span className="text-sm tracking-wide">{benefit}</span>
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
            READY TO JOIN
            <br />
            OUR ROSTER?
          </motion.h2>
          <motion.p
            className="text-lg text-[#F5EFE0]/70 mb-12 leading-relaxed"
            style={{ fontWeight: 300 }}
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
          >
            Submit your music and let's discuss how Caviar Records can elevate your career
          </motion.p>
          <motion.a
            href="mailto:artists@caviarrecords.com"
            className="inline-flex items-center gap-3 px-12 py-5 border-3 border-[#F5EFE0] text-[#F5EFE0] hover:bg-[#F5EFE0] hover:text-[#1a1a1a] transition-all duration-300 text-sm tracking-[0.2em] group uppercase"
            whileHover={{ scale: 1.05, rotate: [0, -2, 2, 0] }}
            whileTap={{ scale: 0.95 }}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
          >
            SUBMIT YOUR MUSIC
            <ArrowRight className="w-5 h-5 group-hover:translate-x-2 transition-transform" />
          </motion.a>
        </div>
      </section>
      <Footer />
    </div>
  );
}