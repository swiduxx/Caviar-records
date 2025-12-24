import { motion } from "motion/react";
import { Headphones, Music, Mic, Sliders, Wand2, Sparkles, ArrowRight } from "lucide-react";
import { Navigation } from "./Navigation";
import { Footer } from "./Footer";

export function ProductionServices() {
  const services = [
    {
      icon: <Music className="w-12 h-12" />,
      title: "Beat Production",
      description: "Custom beat composition tailored to your style. From trap to R&B, drill to afrobeats, our producers create industry-standard instrumentals.",
      features: ["Original Compositions", "Genre Versatility", "Unlimited Revisions", "Full Rights Transfer"]
    },
    {
      icon: <Mic className="w-12 h-12" />,
      title: "Recording & Vocal Production",
      description: "Professional recording sessions with state-of-the-art equipment. Vocal coaching, arrangement, and production to capture your best performance.",
      features: ["Studio Recording", "Vocal Tuning", "Arrangement", "Comping & Editing"]
    },
    {
      icon: <Sliders className="w-12 h-12" />,
      title: "Mixing",
      description: "Expert mixing services that bring clarity, depth, and professional polish to your tracks. Industry-standard sound quality guaranteed.",
      features: ["Stem Mixing", "EQ & Compression", "Effects Processing", "Reference Matching"]
    },
    {
      icon: <Wand2 className="w-12 h-12" />,
      title: "Mastering",
      description: "Final polish for your tracks to ensure they sound perfect across all platforms and playback systems. Streaming-optimized masters.",
      features: ["Loudness Optimization", "Multi-Format Delivery", "Quality Control", "Vinyl Mastering"]
    }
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
            <Headphones className="w-16 h-16 text-[#1a1a1a]" />
          </motion.div>

          <motion.h1
            className="text-7xl md:text-9xl mb-8 tracking-tight"
            style={{ fontFamily: 'Bebas Neue, sans-serif' }}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
          >
            PRODUCTION
            <br />
            <span className="text-[#B8860B]">SERVICES</span>
          </motion.h1>

          <motion.p
            className="text-xl text-[#1a1a1a]/70 max-w-3xl mx-auto mb-12 leading-relaxed"
            style={{ fontWeight: 300 }}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4 }}
          >
            Professional beat composition, recording, mixing, and mastering services. From initial concept to final master, we bring your musical vision to life.
          </motion.p>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-32 px-6 bg-[#D4C5A5]">
        <div className="max-w-7xl mx-auto">
          <motion.div
            className="text-center mb-20"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-6xl md:text-8xl tracking-tight mb-6" style={{ fontFamily: 'Bebas Neue, sans-serif' }}>
              OUR CAPABILITIES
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
                      <Sparkles className="w-3 h-3" />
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
            LET'S CREATE
            <br />
            YOUR SOUND
          </motion.h2>
          <motion.p
            className="text-lg text-[#F5EFE0]/70 mb-12 leading-relaxed"
            style={{ fontWeight: 300 }}
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
          >
            Book a session and experience the Caviar Records production difference
          </motion.p>
          <motion.a
            href="mailto:services@caviarrecords.com"
            className="inline-flex items-center gap-3 px-12 py-5 border-3 border-[#F5EFE0] text-[#F5EFE0] hover:bg-[#F5EFE0] hover:text-[#1a1a1a] transition-all duration-300 text-sm tracking-[0.2em] group uppercase"
            whileHover={{ scale: 1.05, rotate: [0, -2, 2, 0] }}
            whileTap={{ scale: 0.95 }}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
          >
            BOOK A SESSION
            <ArrowRight className="w-5 h-5 group-hover:translate-x-2 transition-transform" />
          </motion.a>
        </div>
      </section>
      <Footer />
    </div>
  );
}
