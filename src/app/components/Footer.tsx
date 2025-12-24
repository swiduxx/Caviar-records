import { motion } from "motion/react";
import { MapPin, Phone, Mail } from "lucide-react";
import { Link } from "react-router-dom";
import { ImageWithFallback } from "./figma/ImageWithFallback";
import caviarLogo from "figma:asset/9d97accf47c269f57a29e12d63bd04bd61dbcb33.png";

export function Footer() {
  return (
    <footer className="py-12 px-6 bg-[#D4C5A5] text-[#1a1a1a] border-t-2 border-[#1a1a1a]/20">
      <div className="max-w-6xl mx-auto">
        <div className="grid md:grid-cols-3 gap-12 mb-10">
          
          {/* Column 1: Services */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="flex flex-col items-center text-center"
          >
            {/* Header Area - Fixed Height */}
            <div className="h-12 flex items-center justify-center mb-6">
              <h4 className="text-base tracking-[0.2em] uppercase text-[#1a1a1a]" style={{ fontWeight: 500 }}>
                Services
              </h4>
            </div>
            
            {/* Content Area */}
            <ul className="space-y-3 text-sm" style={{ fontWeight: 300 }}>
              <motion.li 
                whileHover={{ opacity: 1 }}
                transition={{ duration: 0.2 }}
                className="text-[#1a1a1a] opacity-70"
              >
                <Link to="/record-label" className="transition-all hover:opacity-100">
                  Record Label
                </Link>
              </motion.li>
              <motion.li 
                whileHover={{ opacity: 1 }}
                transition={{ duration: 0.2 }}
                className="text-[#1a1a1a] opacity-70"
              >
                <Link to="/production-services" className="transition-all hover:opacity-100">
                  Production Services
                </Link>
              </motion.li>
              <motion.li 
                whileHover={{ opacity: 1 }}
                transition={{ duration: 0.2 }}
                className="text-[#1a1a1a] opacity-70"
              >
                <Link to="/brands-influencer" className="transition-all hover:opacity-100">
                  Brands & Influencer
                </Link>
              </motion.li>
              <motion.li 
                whileHover={{ opacity: 1 }}
                transition={{ duration: 0.2 }}
                className="text-[#1a1a1a] opacity-70"
              >
                <Link to="/caviar-studios" className="transition-all hover:opacity-100">
                  Caviar Studios
                </Link>
              </motion.li>
            </ul>
          </motion.div>

          {/* Column 2: Company Details (Center) */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="flex flex-col items-center text-center"
          >
            {/* Header Area - Fixed Height */}
            <div className="h-12 flex items-center justify-center mb-6">
              <div className="flex items-center gap-2">
                <ImageWithFallback
                  src={caviarLogo}
                  alt="Caviar Logo"
                  className="w-10 h-10"
                />
                <h4 className="text-base tracking-[0.2em] uppercase text-[#1a1a1a]" style={{ fontWeight: 500 }}>
                  Caviar Records
                </h4>
              </div>
            </div>
            
            {/* Content Area */}
            <div className="space-y-3 text-sm" style={{ fontWeight: 300 }}>
              <p className="text-[#1a1a1a] opacity-70 leading-relaxed">
                Office 6186, 182-184 High St North<br />
                East Ham, London, E6 2JA
              </p>
              
              <div className="space-y-2">
                <div className="flex items-center justify-center gap-2 text-[#1a1a1a] opacity-70">
                  <Phone className="w-4 h-4 flex-shrink-0" />
                  <a 
                    href="tel:+447365540894" 
                    className="hover:opacity-100 transition-opacity"
                  >
                    +44 7365 540894
                  </a>
                </div>
                
                <div className="flex items-center justify-center gap-2 text-[#1a1a1a] opacity-70">
                  <Mail className="w-4 h-4 flex-shrink-0" />
                  <a 
                    href="mailto:Contact@caviarrecords.com" 
                    className="hover:opacity-100 transition-opacity"
                  >
                    Contact@caviarrecords.com
                  </a>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Column 3: Company */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="flex flex-col items-center text-center"
          >
            {/* Header Area - Fixed Height */}
            <div className="h-12 flex items-center justify-center mb-6">
              <h4 className="text-base tracking-[0.2em] uppercase text-[#1a1a1a]" style={{ fontWeight: 500 }}>
                Company
              </h4>
            </div>
            
            {/* Content Area */}
            <ul className="space-y-3 text-sm" style={{ fontWeight: 300 }}>
              <motion.li 
                whileHover={{ opacity: 1 }}
                transition={{ duration: 0.2 }}
                className="text-[#1a1a1a] opacity-70"
              >
                <Link to="/contact" className="transition-all hover:opacity-100">
                  Contact Us
                </Link>
              </motion.li>
              <motion.li 
                whileHover={{ opacity: 1 }}
                transition={{ duration: 0.2 }}
                className="text-[#1a1a1a] opacity-70"
              >
                <Link to="/about" className="transition-all hover:opacity-100">
                  About Us
                </Link>
              </motion.li>
              <motion.li 
                whileHover={{ opacity: 1 }}
                transition={{ duration: 0.2 }}
                className="text-[#1a1a1a] opacity-70"
              >
                <Link to="/privacy" className="transition-all hover:opacity-100">
                  Privacy and Policy
                </Link>
              </motion.li>
              <motion.li 
                whileHover={{ opacity: 1 }}
                transition={{ duration: 0.2 }}
                className="text-[#1a1a1a] opacity-70"
              >
                <Link to="/careers" className="transition-all hover:opacity-100">
                  Careers
                </Link>
              </motion.li>
            </ul>
          </motion.div>
        </div>

        {/* Copyright Section */}
        <motion.div 
          className="pt-5 border-t border-[#1a1a1a]/20 flex flex-col md:flex-row justify-between items-center gap-4 text-xs" 
          style={{ fontWeight: 300 }}
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
        >
          <p className="text-[#1a1a1a] opacity-40">© 2024 Caviar Records. All rights reserved.</p>
          <div className="flex gap-8">
            <Link to="/privacy">
              <motion.span
                whileHover={{ opacity: 1, y: -2 }}
                transition={{ duration: 0.2 }}
                className="text-[#1a1a1a] opacity-40"
              >
                Privacy
              </motion.span>
            </Link>
            <Link to="/privacy">
              <motion.span
                whileHover={{ opacity: 1, y: -2 }}
                transition={{ duration: 0.2 }}
                className="text-[#1a1a1a] opacity-40"
              >
                Terms
              </motion.span>
            </Link>
          </div>
        </motion.div>
      </div>
    </footer>
  );
}