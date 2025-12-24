import { motion } from "motion/react";
import { Shield, Lock, Eye, FileText, ArrowRight } from "lucide-react";
import { Navigation } from "./Navigation";
import { Footer } from "./Footer";
import { Link } from "react-router-dom";

export function Privacy() {
  return (
    <div className="min-h-screen bg-[#F5EFE0]">
      <Navigation />

      {/* Hero Section */}
      <section className="pt-32 pb-16 px-6">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="mb-6"
          >
            <Shield className="w-16 h-16 mx-auto text-[#1a1a1a] mb-4" />
          </motion.div>
          
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="text-[#1a1a1a] mb-4 tracking-tight"
            style={{ fontFamily: 'Bebas Neue, sans-serif' }}
          >
            Privacy Policy
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-[#1a1a1a]/70 text-sm"
            style={{ fontWeight: 300 }}
          >
            Last Updated: December 24, 2024
          </motion.p>
        </div>
      </section>

      {/* Content Section */}
      <section className="pb-20 px-6">
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="space-y-12"
          >
            {/* Introduction */}
            <div className="bg-[#D4C5A5] p-8 border-2 border-[#1a1a1a]/10">
              <h2 className="text-[#1a1a1a] mb-4 tracking-wider" style={{ fontFamily: 'Bebas Neue, sans-serif' }}>
                Introduction
              </h2>
              <p className="text-[#1a1a1a]/70 leading-relaxed" style={{ fontWeight: 300 }}>
                Caviar Records Ltd ("we," "our," or "us") is committed to protecting your privacy. This Privacy Policy explains how we collect, use, disclose, and safeguard your information when you visit our website or use our services.
              </p>
            </div>

            {/* Information We Collect */}
            <div>
              <div className="flex items-center gap-3 mb-4">
                <FileText className="w-6 h-6 text-[#1a1a1a]" />
                <h2 className="text-[#1a1a1a] tracking-wider" style={{ fontFamily: 'Bebas Neue, sans-serif' }}>
                  Information We Collect
                </h2>
              </div>
              <div className="space-y-4 text-[#1a1a1a]/70" style={{ fontWeight: 300 }}>
                <div>
                  <h3 className="text-[#1a1a1a] mb-2" style={{ fontWeight: 400 }}>Personal Information</h3>
                  <p className="leading-relaxed">
                    We may collect personal information that you voluntarily provide to us when you contact us, sign up for our services, or engage with our platform. This may include your name, email address, phone number, and other contact details.
                  </p>
                </div>
                <div>
                  <h3 className="text-[#1a1a1a] mb-2" style={{ fontWeight: 400 }}>Usage Data</h3>
                  <p className="leading-relaxed">
                    We automatically collect certain information when you visit our website, including your IP address, browser type, operating system, access times, and pages viewed.
                  </p>
                </div>
              </div>
            </div>

            {/* How We Use Your Information */}
            <div>
              <div className="flex items-center gap-3 mb-4">
                <Lock className="w-6 h-6 text-[#1a1a1a]" />
                <h2 className="text-[#1a1a1a] tracking-wider" style={{ fontFamily: 'Bebas Neue, sans-serif' }}>
                  How We Use Your Information
                </h2>
              </div>
              <ul className="space-y-3 text-[#1a1a1a]/70" style={{ fontWeight: 300 }}>
                <li className="flex gap-3">
                  <span className="text-[#1a1a1a] mt-1">•</span>
                  <span>To provide, operate, and maintain our services</span>
                </li>
                <li className="flex gap-3">
                  <span className="text-[#1a1a1a] mt-1">•</span>
                  <span>To improve, personalize, and expand our services</span>
                </li>
                <li className="flex gap-3">
                  <span className="text-[#1a1a1a] mt-1">•</span>
                  <span>To communicate with you about our services, updates, and promotional offers</span>
                </li>
                <li className="flex gap-3">
                  <span className="text-[#1a1a1a] mt-1">•</span>
                  <span>To process your transactions and manage your requests</span>
                </li>
                <li className="flex gap-3">
                  <span className="text-[#1a1a1a] mt-1">•</span>
                  <span>To detect, prevent, and address technical issues or fraudulent activity</span>
                </li>
              </ul>
            </div>

            {/* Data Protection */}
            <div>
              <div className="flex items-center gap-3 mb-4">
                <Eye className="w-6 h-6 text-[#1a1a1a]" />
                <h2 className="text-[#1a1a1a] tracking-wider" style={{ fontFamily: 'Bebas Neue, sans-serif' }}>
                  Data Protection
                </h2>
              </div>
              <p className="text-[#1a1a1a]/70 leading-relaxed" style={{ fontWeight: 300 }}>
                We implement appropriate technical and organizational security measures to protect your personal information against unauthorized access, alteration, disclosure, or destruction. However, no method of transmission over the internet is 100% secure, and we cannot guarantee absolute security.
              </p>
            </div>

            {/* Your Rights */}
            <div className="bg-[#D4C5A5] p-8 border-2 border-[#1a1a1a]/10">
              <h2 className="text-[#1a1a1a] mb-4 tracking-wider" style={{ fontFamily: 'Bebas Neue, sans-serif' }}>
                Your Rights
              </h2>
              <p className="text-[#1a1a1a]/70 leading-relaxed mb-4" style={{ fontWeight: 300 }}>
                Depending on your location, you may have the following rights regarding your personal information:
              </p>
              <ul className="space-y-2 text-[#1a1a1a]/70" style={{ fontWeight: 300 }}>
                <li className="flex gap-3">
                  <span className="text-[#1a1a1a] mt-1">•</span>
                  <span>Access to your personal data</span>
                </li>
                <li className="flex gap-3">
                  <span className="text-[#1a1a1a] mt-1">•</span>
                  <span>Correction of inaccurate data</span>
                </li>
                <li className="flex gap-3">
                  <span className="text-[#1a1a1a] mt-1">•</span>
                  <span>Deletion of your personal data</span>
                </li>
                <li className="flex gap-3">
                  <span className="text-[#1a1a1a] mt-1">•</span>
                  <span>Restriction of processing</span>
                </li>
                <li className="flex gap-3">
                  <span className="text-[#1a1a1a] mt-1">•</span>
                  <span>Data portability</span>
                </li>
              </ul>
            </div>

            {/* Contact Us */}
            <div>
              <h2 className="text-[#1a1a1a] mb-4 tracking-wider" style={{ fontFamily: 'Bebas Neue, sans-serif' }}>
                Contact Us
              </h2>
              <p className="text-[#1a1a1a]/70 leading-relaxed mb-4" style={{ fontWeight: 300 }}>
                If you have any questions about this Privacy Policy, please contact us at:
              </p>
              <div className="space-y-2 text-[#1a1a1a]/70" style={{ fontWeight: 300 }}>
                <p>Caviar Records Ltd</p>
                <p>Office 6186, 182-184 High Street North</p>
                <p>East Ham, London, E6 2JA</p>
                <p>Email: <a href="mailto:Contact@caviarrecords.com" className="text-[#1a1a1a] hover:opacity-70 transition-opacity">Contact@caviarrecords.com</a></p>
                <p>Phone: <a href="tel:+447365540894" className="text-[#1a1a1a] hover:opacity-70 transition-opacity">+44 7365 540894</a></p>
              </div>
            </div>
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
            QUESTIONS ABOUT
            <br />
            YOUR PRIVACY?
          </motion.h2>
          <motion.p
            className="text-lg text-[#F5EFE0]/70 mb-12 leading-relaxed"
            style={{ fontWeight: 300 }}
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
          >
            We're committed to transparency and protecting your data. If you have any questions about how we handle your information, we're here to help.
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
              CONTACT US
              <ArrowRight className="w-5 h-5 group-hover:translate-x-2 transition-transform" />
            </motion.div>
          </Link>
        </div>
      </section>

      <Footer />
    </div>
  );
}