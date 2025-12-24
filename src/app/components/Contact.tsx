import { motion } from "motion/react";
import { Mail, Phone, MapPin, Instagram, Twitter, Youtube, Linkedin, Send, ArrowRight } from "lucide-react";
import { Navigation } from "./Navigation";
import { Footer } from "./Footer";

export function Contact() {
  const contactInfo = [
    {
      icon: <Mail className="w-8 h-8" />,
      title: "Email",
      detail: "Contact@caviarrecords.com",
      link: "mailto:Contact@caviarrecords.com"
    },
    {
      icon: <Phone className="w-8 h-8" />,
      title: "Phone",
      detail: "+44 7365 540894",
      link: "tel:+447365540894"
    },
    {
      icon: <MapPin className="w-8 h-8" />,
      title: "Location",
      detail: "Office 6186, 182-184 High Street North, East Ham, London, E6 2JA",
      link: "https://maps.google.com/maps?q=Office+6186,+182-184+High+Street+North,+East+Ham,+London,+E6+2JA"
    }
  ];

  const socialLinks = [
    {
      icon: <Instagram className="w-6 h-6" />,
      name: "Instagram",
      url: "https://instagram.com/caviarrecords"
    },
    {
      icon: <Twitter className="w-6 h-6" />,
      name: "Twitter",
      url: "https://twitter.com/caviarrecords"
    },
    {
      icon: <Youtube className="w-6 h-6" />,
      name: "YouTube",
      url: "https://youtube.com/caviarrecords"
    },
    {
      icon: <Linkedin className="w-6 h-6" />,
      name: "LinkedIn",
      url: "https://linkedin.com/caviarrecords"
    }
  ];

  const fadeInUp = {
    initial: { opacity: 0, y: 60 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true },
    transition: { duration: 0.8, ease: "easeOut" }
  };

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
            Get In Touch
          </motion.div>

          <motion.h1
            className="text-7xl md:text-9xl mb-8 tracking-tight"
            style={{ fontFamily: 'Bebas Neue, sans-serif' }}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
          >
            CONTACT
            <br />
            <span className="text-[#1a1a1a]">US</span>
          </motion.h1>

          <motion.p
            className="text-xl text-[#1a1a1a]/70 max-w-3xl mx-auto mb-12 leading-relaxed"
            style={{ fontWeight: 300 }}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4 }}
          >
            Ready to elevate your music career? Let's start a conversation about how Caviar Records can help you achieve your artistic vision.
          </motion.p>
        </div>
      </section>

      {/* Contact Info Cards */}
      <section className="py-20 px-6 bg-[#D4C5A5]">
        <div className="max-w-7xl mx-auto">
          <motion.div 
            className="grid md:grid-cols-3 gap-8 mb-20"
            {...fadeInUp}
          >
            {contactInfo.map((info, index) => (
              <motion.div
                key={index}
                className="bg-[#F5EFE0] border-2 border-[#1a1a1a]/20 p-8 text-center group hover:border-[#1a1a1a] transition-all duration-300"
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ y: -10, scale: 1.02 }}
              >
                <motion.div 
                  className="text-[#1a1a1a] mb-4 flex justify-center opacity-60 group-hover:opacity-100 transition-opacity"
                  whileHover={{ rotate: 360 }}
                  transition={{ duration: 0.6 }}
                >
                  {info.icon}
                </motion.div>
                <h3 className="text-lg tracking-wider mb-2 uppercase" style={{ fontFamily: 'Bebas Neue, sans-serif' }}>
                  {info.title}
                </h3>
                {info.link ? (
                  <a 
                    href={info.link}
                    className="text-[#1a1a1a]/70 hover:text-[#1a1a1a] transition-colors"
                    style={{ fontWeight: 300 }}
                  >
                    {info.detail}
                  </a>
                ) : (
                  <p className="text-[#1a1a1a]/70" style={{ fontWeight: 300 }}>
                    {info.detail}
                  </p>
                )}
              </motion.div>
            ))}
          </motion.div>

          {/* Contact Form */}
          <motion.div
            id="contact-form"
            className="max-w-3xl mx-auto bg-[#F5EFE0] border-2 border-[#1a1a1a]/20 p-8 md:p-12"
            {...fadeInUp}
          >
            <h2 className="text-4xl md:text-5xl mb-8 tracking-tight text-center" style={{ fontFamily: 'Bebas Neue, sans-serif' }}>
              Send Us A Message
            </h2>
            
            <form className="space-y-6" onSubmit={(e) => {
              e.preventDefault();
              alert('Thank you for your message! For a working contact form, this would be connected to your email service or backend. Please email us directly at Contact@caviarrecords.com');
            }}>
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm tracking-wider mb-2 uppercase" style={{ fontFamily: 'Bebas Neue, sans-serif' }}>
                    Name *
                  </label>
                  <input
                    type="text"
                    required
                    className="w-full px-4 py-3 bg-[#F5EFE0] border-2 border-[#1a1a1a]/20 focus:border-[#1a1a1a] outline-none transition-colors"
                    placeholder="Your name"
                  />
                </div>
                <div>
                  <label className="block text-sm tracking-wider mb-2 uppercase" style={{ fontFamily: 'Bebas Neue, sans-serif' }}>
                    Email *
                  </label>
                  <input
                    type="email"
                    required
                    className="w-full px-4 py-3 bg-[#F5EFE0] border-2 border-[#1a1a1a]/20 focus:border-[#1a1a1a] outline-none transition-colors"
                    placeholder="your.email@example.com"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm tracking-wider mb-2 uppercase" style={{ fontFamily: 'Bebas Neue, sans-serif' }}>
                  Subject *
                </label>
                <input
                  type="text"
                  required
                  className="w-full px-4 py-3 bg-[#F5EFE0] border-2 border-[#1a1a1a]/20 focus:border-[#1a1a1a] outline-none transition-colors"
                  placeholder="What is this about?"
                />
              </div>

              <div>
                <label className="block text-sm tracking-wider mb-2 uppercase" style={{ fontFamily: 'Bebas Neue, sans-serif' }}>
                  Service Interest
                </label>
                <select className="w-full px-4 py-3 bg-[#F5EFE0] border-2 border-[#1a1a1a]/20 focus:border-[#1a1a1a] outline-none transition-colors">
                  <option>Select a service...</option>
                  <option>Record Label</option>
                  <option>Production Services</option>
                  <option>Brands & Influencer Marketing</option>
                  <option>Caviar Studios</option>
                  <option>Marketing Agency</option>
                  <option>Other</option>
                </select>
              </div>

              <div>
                <label className="block text-sm tracking-wider mb-2 uppercase" style={{ fontFamily: 'Bebas Neue, sans-serif' }}>
                  Message *
                </label>
                <textarea
                  required
                  rows={6}
                  className="w-full px-4 py-3 bg-[#F5EFE0] border-2 border-[#1a1a1a]/20 focus:border-[#1a1a1a] outline-none transition-colors resize-none"
                  placeholder="Tell us about your project..."
                />
              </div>

              <motion.button
                type="submit"
                className="w-full px-8 py-4 bg-[#1a1a1a] text-[#F5EFE0] hover:bg-[#000000] transition-all duration-300 text-sm tracking-wider flex items-center justify-center gap-2 group"
                whileHover={{ scale: 1.02, y: -2 }}
                whileTap={{ scale: 0.98 }}
              >
                SEND MESSAGE
                <Send className="w-4 h-4 group-hover:translate-x-2 transition-transform" />
              </motion.button>
            </form>
          </motion.div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-32 px-6 bg-[#1a1a1a] text-[#F5EFE0]">
        <div className="max-w-4xl mx-auto text-center">
          <motion.h2
            className="text-5xl md:text-7xl mb-8 tracking-tight"
            style={{ fontFamily: 'Bebas Neue, sans-serif' }}
            {...fadeInUp}
          >
            Ready to Make<br />Something Extraordinary?
          </motion.h2>
          <motion.p
            className="text-lg text-[#F5EFE0]/70 mb-12 leading-relaxed"
            style={{ fontWeight: 300 }}
            {...fadeInUp}
          >
            Whether you're an emerging artist or an established brand, we're here to bring your vision to life.
          </motion.p>
          <motion.a
            href="#contact-form"
            className="inline-flex items-center gap-3 px-12 py-5 border-3 border-[#F5EFE0] text-[#F5EFE0] hover:bg-[#F5EFE0] hover:text-[#1a1a1a] transition-all duration-300 text-sm tracking-[0.2em] uppercase group"
            whileHover={{ scale: 1.05, rotate: [0, -2, 2, 0] }}
            whileTap={{ scale: 0.95 }}
            {...fadeInUp}
            onClick={(e) => {
              e.preventDefault();
              document.getElementById('contact-form')?.scrollIntoView({ 
                behavior: 'smooth',
                block: 'center'
              });
            }}
          >
            START A CONVERSATION
            <ArrowRight className="w-5 h-5 group-hover:translate-x-2 transition-transform" />
          </motion.a>
        </div>
      </section>
      <Footer />
    </div>
  );
}