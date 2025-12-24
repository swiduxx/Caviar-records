import { motion } from "motion/react";
import { Briefcase, Users, Heart, TrendingUp, Mail, ArrowRight } from "lucide-react";
import { Navigation } from "./Navigation";
import { Footer } from "./Footer";
import { Link } from "react-router-dom";

export function Careers() {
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
            <Briefcase className="w-16 h-16 mx-auto text-[#1a1a1a] mb-4" />
          </motion.div>
          
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="text-[#1a1a1a] mb-6 tracking-tight"
            style={{ fontFamily: 'Bebas Neue, sans-serif' }}
          >
            Careers at Caviar Records
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-[#1a1a1a]/70 max-w-3xl mx-auto leading-relaxed"
            style={{ fontWeight: 300 }}
          >
            Join our team and be part of a luxurious journey in music innovation. We're always looking for talented individuals who share our passion for excellence.
          </motion.p>
        </div>
      </section>

      {/* Why Join Us Section */}
      <section className="py-20 px-6 bg-[#D4C5A5]">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <h2 className="text-[#1a1a1a] mb-4 tracking-tight" style={{ fontFamily: 'Bebas Neue, sans-serif' }}>
              Why Join Caviar Records?
            </h2>
            <div className="w-20 h-1 bg-[#1a1a1a] mx-auto"></div>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                icon: <Users className="w-10 h-10" />,
                title: "Collaborative Culture",
                description: "Work with talented professionals who are passionate about music and innovation."
              },
              {
                icon: <TrendingUp className="w-10 h-10" />,
                title: "Growth Opportunities",
                description: "We invest in our team's development with training and career advancement paths."
              },
              {
                icon: <Heart className="w-10 h-10" />,
                title: "Creative Freedom",
                description: "Express your creativity and contribute to groundbreaking projects in the music industry."
              }
            ].map((benefit, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="bg-[#F5EFE0] p-8 text-center border-2 border-[#1a1a1a]/10 hover:border-[#1a1a1a]/30 transition-all"
              >
                <div className="text-[#1a1a1a] mb-4 flex justify-center">
                  {benefit.icon}
                </div>
                <h3 className="text-[#1a1a1a] mb-3 tracking-wider" style={{ fontFamily: 'Bebas Neue, sans-serif' }}>
                  {benefit.title}
                </h3>
                <p className="text-[#1a1a1a]/70 text-sm" style={{ fontWeight: 300 }}>
                  {benefit.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Open Positions Section */}
      <section className="py-20 px-6">
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <h2 className="text-[#1a1a1a] mb-4 tracking-tight" style={{ fontFamily: 'Bebas Neue, sans-serif' }}>
              Open Positions
            </h2>
            <div className="w-20 h-1 bg-[#1a1a1a] mx-auto"></div>
          </motion.div>

          <div className="space-y-6">
            {[
              {
                title: "A&R Manager",
                department: "Record Label",
                type: "Full-Time",
                description: "Scout and develop new talent, manage artist relationships, and guide creative direction."
              },
              {
                title: "Audio Engineer",
                department: "Production Services",
                type: "Full-Time",
                description: "Oversee mixing, mastering, and audio production for our roster of artists."
              },
              {
                title: "Marketing Specialist",
                department: "Brands & Influencer Marketing",
                type: "Full-Time",
                description: "Develop and execute marketing campaigns for artists and brand partnerships."
              },
              {
                title: "Video Producer",
                department: "Caviar Studios",
                type: "Full-Time",
                description: "Lead video production projects from concept to final delivery for music videos and brand content."
              },
              {
                title: "Social Media Manager",
                department: "Marketing",
                type: "Full-Time",
                description: "Manage social media presence, create engaging content, and grow our online community."
              }
            ].map((position, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="bg-[#D4C5A5] p-8 border-2 border-[#1a1a1a]/10 hover:border-[#1a1a1a]/30 transition-all group"
              >
                <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-4">
                  <div>
                    <h3 className="text-[#1a1a1a] mb-2 tracking-wider" style={{ fontFamily: 'Bebas Neue, sans-serif' }}>
                      {position.title}
                    </h3>
                    <div className="flex flex-wrap gap-3 text-xs text-[#1a1a1a]/70" style={{ fontWeight: 300 }}>
                      <span className="px-3 py-1 bg-[#F5EFE0] border border-[#1a1a1a]/20">
                        {position.department}
                      </span>
                      <span className="px-3 py-1 bg-[#F5EFE0] border border-[#1a1a1a]/20">
                        {position.type}
                      </span>
                    </div>
                  </div>
                  <motion.button
                    whileHover={{ x: 5 }}
                    className="flex items-center gap-2 text-[#1a1a1a] group-hover:opacity-100 opacity-70 transition-opacity"
                    style={{ fontWeight: 400 }}
                  >
                    <span className="text-sm">Apply Now</span>
                    <ArrowRight className="w-4 h-4" />
                  </motion.button>
                </div>
                <p className="text-[#1a1a1a]/70 text-sm leading-relaxed" style={{ fontWeight: 300 }}>
                  {position.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-32 px-6 bg-[#1a1a1a] text-[#F5EFE0]">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <Mail className="w-12 h-12 mx-auto text-[#F5EFE0] mb-6" />
            <h2 className="text-6xl md:text-8xl text-[#F5EFE0] mb-8 tracking-tight" style={{ fontFamily: 'Bebas Neue, sans-serif' }}>
              DON'T SEE A
              <br />
              PERFECT FIT?
            </h2>
            <p className="text-[#F5EFE0]/70 mb-12 leading-relaxed text-lg" style={{ fontWeight: 300 }}>
              We're always interested in hearing from talented individuals. Send us your resume and tell us how you can contribute to Caviar Records.
            </p>
            <Link to="/contact">
              <motion.div
                whileHover={{ scale: 1.05, rotate: [0, -2, 2, 0] }}
                whileTap={{ scale: 0.95 }}
                className="inline-flex items-center gap-3 px-12 py-5 border-3 border-[#F5EFE0] text-[#F5EFE0] hover:bg-[#F5EFE0] hover:text-[#1a1a1a] transition-all duration-300 text-sm tracking-[0.2em] group uppercase"
              >
                <span>Send Your Resume</span>
                <ArrowRight className="w-5 h-5 group-hover:translate-x-2 transition-transform" />
              </motion.div>
            </Link>
          </motion.div>
        </div>
      </section>

      <Footer />
    </div>
  );
}