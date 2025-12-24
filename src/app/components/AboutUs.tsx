import { motion } from "motion/react";
import { Award, Users, Globe, Heart, Target, Sparkles } from "lucide-react";
import { Navigation } from "./Navigation";
import { Footer } from "./Footer";
import { ImageWithFallback } from "./figma/ImageWithFallback";
import caviarLogo from "figma:asset/9d97accf47c269f57a29e12d63bd04bd61dbcb33.png";

export function AboutUs() {
  return (
    <div className="min-h-screen bg-[#F5EFE0]">
      <Navigation />

      {/* Hero Section */}
      <section className="pt-32 pb-20 px-6">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="mb-8"
          >
            <ImageWithFallback
              src={caviarLogo}
              alt="Caviar Records"
              className="w-24 h-24 mx-auto mb-6"
            />
          </motion.div>
          
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="text-[#1a1a1a] mb-6 tracking-tight"
            style={{ fontFamily: 'Bebas Neue, sans-serif' }}
          >
            About Caviar Records
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-[#1a1a1a]/70 max-w-3xl mx-auto leading-relaxed"
            style={{ fontWeight: 300 }}
          >
            We are a full-service music label dedicated to excellence in every note. Since 2024, Caviar Records has been at the forefront of artist development, music production, and creative innovation.
          </motion.p>
        </div>
      </section>

      {/* Our Story Section */}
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
              Our Story
            </h2>
            <div className="w-20 h-1 bg-[#1a1a1a] mx-auto"></div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="max-w-3xl mx-auto space-y-6 text-[#1a1a1a]/70"
            style={{ fontWeight: 300 }}
          >
            <p className="leading-relaxed">
              Caviar Records was founded with a vision to redefine the music industry through luxurious service and uncompromising quality. Like the delicacy we're named after, we believe in offering only the finest experiences for our artists and partners.
            </p>
            <p className="leading-relaxed">
              Our journey began with a simple belief: that artists deserve a label that invests in their vision, supports their growth, and amplifies their voice. Today, we've grown into a comprehensive music enterprise, offering everything from record label services to full-scale production, marketing, and visual content creation through Caviar Studios.
            </p>
            <p className="leading-relaxed">
              We've had the privilege of working with major brands including Warner Music, Atlantic Records UK, Western Union, and many others, while maintaining our commitment to nurturing emerging talent and fostering creative innovation.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-20 px-6">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <h2 className="text-[#1a1a1a] mb-4 tracking-tight" style={{ fontFamily: 'Bebas Neue, sans-serif' }}>
              Our Values
            </h2>
            <div className="w-20 h-1 bg-[#1a1a1a] mx-auto"></div>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                icon: <Award className="w-10 h-10" />,
                title: "Excellence",
                description: "We maintain the highest standards in every project, from artist development to final production."
              },
              {
                icon: <Heart className="w-10 h-10" />,
                title: "Artist-First",
                description: "Our artists are at the heart of everything we do. Their success is our success."
              },
              {
                icon: <Target className="w-10 h-10" />,
                title: "Innovation",
                description: "We embrace new technologies and creative approaches to stay ahead of industry trends."
              },
              {
                icon: <Users className="w-10 h-10" />,
                title: "Collaboration",
                description: "We believe in the power of partnership, working closely with artists and brands alike."
              },
              {
                icon: <Globe className="w-10 h-10" />,
                title: "Global Reach",
                description: "Our network spans across continents, connecting artists with worldwide opportunities."
              },
              {
                icon: <Sparkles className="w-10 h-10" />,
                title: "Quality",
                description: "From beats to brand campaigns, we deliver nothing but the finest craftsmanship."
              }
            ].map((value, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="bg-[#D4C5A5] p-8 text-center border-2 border-[#1a1a1a]/10 hover:border-[#1a1a1a]/30 transition-all"
              >
                <div className="text-[#1a1a1a] mb-4 flex justify-center">
                  {value.icon}
                </div>
                <h3 className="text-[#1a1a1a] mb-3 tracking-wider" style={{ fontFamily: 'Bebas Neue, sans-serif' }}>
                  {value.title}
                </h3>
                <p className="text-[#1a1a1a]/70 text-sm" style={{ fontWeight: 300 }}>
                  {value.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Mission Section */}
      <section className="py-32 px-6 bg-[#1a1a1a] text-[#F5EFE0]">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-6xl md:text-8xl text-[#F5EFE0] mb-6 tracking-tight" style={{ fontFamily: 'Bebas Neue, sans-serif' }}>
              Our Mission
            </h2>
            <div className="w-20 h-1 bg-[#F5EFE0] mx-auto mb-8"></div>
            <p className="text-[#F5EFE0]/70 text-lg leading-relaxed" style={{ fontWeight: 300 }}>
              To empower artists and brands through exceptional music services, innovative production, and strategic partnerships. We strive to create a legacy of quality, creativity, and success that resonates across the global music industry.
            </p>
          </motion.div>
        </div>
      </section>

      <Footer />
    </div>
  );
}