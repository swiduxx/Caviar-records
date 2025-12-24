import { useState } from "react";
import { motion } from "motion/react";
import { Youtube, Instagram, Play, ExternalLink } from "lucide-react";
import { ImageWithFallback } from "./figma/ImageWithFallback";

export function Gallery() {
  const [activeTab, setActiveTab] = useState<"youtube" | "instagram">("youtube");

  const youtubeVideos = [
    {
      title: "Luna Rivers - Midnight Dreams",
      thumbnail: "https://img.youtube.com/vi/q75CjUa9z_E/maxresdefault.jpg",
      views: "2.5M",
      link: "https://www.youtube.com/watch?v=q75CjUa9z_E"
    },
    {
      title: "The Midnight Echo - Live Session",
      thumbnail: "https://img.youtube.com/vi/7MC8FKxZeuA/maxresdefault.jpg",
      views: "1.8M",
      link: "https://www.youtube.com/watch?v=7MC8FKxZeuA"
    },
    {
      title: "Voltage - Electric Nights",
      thumbnail: "https://img.youtube.com/vi/JpluGG9ouCA/maxresdefault.jpg",
      views: "3.2M",
      link: "https://www.youtube.com/watch?v=JpluGG9ouCA"
    },
    {
      title: "Behind The Scenes - Studio Life",
      thumbnail: "https://images.unsplash.com/photo-1588418138111-c8f8c7d9cb0c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzdHVkaW8lMjByZWNvcmRpbmclMjBzZXNzaW9ufGVufDF8fHx8MTc2NjQ5MDY1OXww&ixlib=rb-4.1.0&q=80&w=1080",
      views: "950K",
      link: "https://youtube.com"
    }
  ];

  const instagramCampaigns = [
    {
      title: "Caviar Records Campaign",
      image: "https://images.unsplash.com/photo-1728301078583-53bcfdcc2861?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtdXNpYyUyMGFydGlzdCUyMHBlcmZvcm1hbmNlfGVufDF8fHx8MTc2NjQ2ODc4OHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      likes: "45K",
      link: "https://www.instagram.com/reel/DFTEEFUtb0e/?igsh=bGlqbnBweHprNzJ1"
    },
    {
      title: "Studio Session Highlight",
      image: "https://images.unsplash.com/photo-1588418138111-c8f8c7d9cb0c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzdHVkaW8lMjByZWNvcmRpbmclMjBzZXNzaW9ufGVufDF8fHx8MTc2NjQ5MDY1OXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      likes: "62K",
      link: "https://www.instagram.com/reel/C-LNFtUKTAN/?igsh=NnhyNWtiMGEyZHdr"
    },
    {
      title: "Brand Collaboration",
      image: "https://images.unsplash.com/photo-1658123861756-93ff01992973?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxicmFuZCUyMGNhbXBhaWduJTIwcGhvdG9ncmFwaHl8ZW58MXx8fHwxNzY2NDk3MDIzfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      likes: "38K",
      link: "https://instagram.com"
    },
    {
      title: "Album Release Campaign",
      image: "https://images.unsplash.com/photo-1758513227184-4132b4a6a5e0?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhbGJ1bSUyMGNvdmVyJTIwc2hvb3R8ZW58MXx8fHwxNzY2NDk4NzkxfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      likes: "71K",
      link: "https://instagram.com"
    }
  ];

  const staggerContainer = {
    initial: {},
    whileInView: {
      transition: {
        staggerChildren: 0.15
      }
    },
    viewport: { once: true }
  };

  const fadeInUp = {
    initial: { opacity: 0, y: 60 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true },
    transition: { duration: 0.8, ease: "easeOut" }
  };

  return (
    <section id="gallery" className="py-32 px-6 bg-[#D4C5A5] relative">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <motion.div className="text-center mb-16" {...fadeInUp}>
          <div className="inline-block mb-6 px-6 py-2 border-2 border-[#1a1a1a]/30 text-[#1a1a1a] text-xs tracking-[0.3em] uppercase">
            Our Work
          </div>
          <h2 className="text-6xl md:text-8xl tracking-tight mb-6" style={{ fontFamily: 'Bebas Neue, sans-serif' }}>
            GALLERY
          </h2>
          <p className="text-[#1a1a1a]/70 max-w-2xl mx-auto leading-relaxed" style={{ fontWeight: 300 }}>
            Explore our latest music videos and marketing campaigns
          </p>
        </motion.div>

        {/* Tab Switcher */}
        <motion.div 
          className="flex justify-center gap-4 mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
        >
          <motion.button
            onClick={() => setActiveTab("youtube")}
            className={`flex items-center gap-3 px-8 py-4 border-2 transition-all duration-300 ${
              activeTab === "youtube"
                ? "bg-[#1a1a1a] text-[#F5EFE0] border-[#1a1a1a]"
                : "border-[#1a1a1a]/30 text-[#1a1a1a] hover:border-[#1a1a1a]"
            }`}
            whileHover={{ scale: 1.05, rotate: [0, -2, 2, 0] }}
            whileTap={{ scale: 0.95 }}
          >
            <Youtube className="w-5 h-5" />
            <span className="text-sm tracking-wider uppercase" style={{ fontFamily: 'Bebas Neue, sans-serif' }}>YouTube Videos</span>
          </motion.button>
          
          <motion.button
            onClick={() => setActiveTab("instagram")}
            className={`flex items-center gap-3 px-8 py-4 border-2 transition-all duration-300 ${
              activeTab === "instagram"
                ? "bg-[#1a1a1a] text-[#F5EFE0] border-[#1a1a1a]"
                : "border-[#1a1a1a]/30 text-[#1a1a1a] hover:border-[#1a1a1a]"
            }`}
            whileHover={{ scale: 1.05, rotate: [0, -2, 2, 0] }}
            whileTap={{ scale: 0.95 }}
          >
            <Instagram className="w-5 h-5" />
            <span className="text-sm tracking-wider uppercase" style={{ fontFamily: 'Bebas Neue, sans-serif' }}>Instagram Campaigns</span>
          </motion.button>
        </motion.div>

        {/* Content Grid - YouTube */}
        {activeTab === "youtube" && (
          <motion.div
            className="grid md:grid-cols-2 lg:grid-cols-4 gap-6"
            variants={staggerContainer}
            initial="initial"
            whileInView="whileInView"
            viewport={{ once: true }}
            key="youtube-grid"
          >
            {youtubeVideos.map((video, index) => (
              <motion.a
                key={index}
                href={video.link}
                target="_blank"
                rel="noopener noreferrer"
                className="group relative block"
                variants={{
                  initial: { opacity: 0, y: 50, rotate: -5 },
                  whileInView: { opacity: 1, y: 0, rotate: 0 }
                }}
                transition={{ duration: 0.6 }}
                whileHover={{ y: -15, rotate: [0, 2, -2, 0] }}
              >
                <div className="relative overflow-hidden aspect-video bg-[#F5EFE0] border-3 border-[#1a1a1a]/20 group-hover:border-[#1a1a1a] transition-all duration-500">
                  <ImageWithFallback
                    src={video.thumbnail}
                    alt={video.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 opacity-90"
                  />
                  
                  {/* Overlay */}
                  <div className="absolute inset-0 bg-[#1a1a1a]/40 group-hover:bg-[#1a1a1a]/60 transition-all duration-500"></div>
                  
                  {/* Play Icon */}
                  <motion.div 
                    className="absolute inset-0 flex items-center justify-center"
                    initial={{ scale: 0 }}
                    whileInView={{ scale: 1 }}
                    transition={{ delay: index * 0.1 + 0.3, type: "spring" }}
                  >
                    <div className="w-16 h-16 rounded-full bg-[#F5EFE0] flex items-center justify-center group-hover:scale-125 transition-transform duration-300 border-2 border-[#1a1a1a]">
                      <Play className="w-7 h-7 text-[#1a1a1a] ml-1" fill="currentColor" />
                    </div>
                  </motion.div>
                  
                  {/* Views Badge */}
                  <div className="absolute top-4 right-4 px-3 py-1 bg-[#F5EFE0]/90 text-[#1a1a1a] text-xs tracking-wider border border-[#1a1a1a]/30">
                    {video.views} views
                  </div>
                </div>
                
                <div className="mt-4">
                  <h3 className="text-sm tracking-wide text-[#1a1a1a] group-hover:text-[#000000] transition-colors duration-300 uppercase" style={{ fontFamily: 'Bebas Neue, sans-serif', letterSpacing: '0.1em' }}>
                    {video.title}
                  </h3>
                </div>
              </motion.a>
            ))}
          </motion.div>
        )}

        {/* Content Grid - Instagram */}
        {activeTab === "instagram" && (
          <motion.div
            className="grid md:grid-cols-2 lg:grid-cols-4 gap-6"
            variants={staggerContainer}
            initial="initial"
            whileInView="whileInView"
            viewport={{ once: true }}
            key="instagram-grid"
          >
            {instagramCampaigns.map((campaign, index) => (
              <motion.a
                key={index}
                href={campaign.link}
                target="_blank"
                rel="noopener noreferrer"
                className="group relative block"
                variants={{
                  initial: { opacity: 0, y: 50, rotate: 5 },
                  whileInView: { opacity: 1, y: 0, rotate: 0 }
                }}
                transition={{ duration: 0.6 }}
                whileHover={{ y: -15, rotate: [0, -2, 2, 0] }}
              >
                <div className="relative overflow-hidden aspect-square bg-[#F5EFE0] border-3 border-[#1a1a1a]/20 group-hover:border-[#1a1a1a] transition-all duration-500">
                  <ImageWithFallback
                    src={campaign.image}
                    alt={campaign.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 opacity-90"
                  />
                  
                  {/* Overlay */}
                  <div className="absolute inset-0 bg-[#1a1a1a]/20 group-hover:bg-[#1a1a1a]/40 transition-all duration-500"></div>
                  
                  {/* External Link Icon */}
                  <motion.div 
                    className="absolute top-4 right-4 w-10 h-10 rounded-full bg-[#F5EFE0] border-2 border-[#1a1a1a] flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                    whileHover={{ scale: 1.2, rotate: 90 }}
                  >
                    <ExternalLink className="w-5 h-5 text-[#1a1a1a]" />
                  </motion.div>
                  
                  {/* Likes Badge */}
                  <div className="absolute bottom-4 left-4 px-3 py-1 bg-[#F5EFE0]/90 text-[#1a1a1a] text-xs tracking-wider border border-[#1a1a1a]/30">
                    {campaign.likes} likes
                  </div>
                </div>
                
                <div className="mt-4">
                  <h3 className="text-sm tracking-wide text-[#1a1a1a] group-hover:text-[#000000] transition-colors duration-300 uppercase" style={{ fontFamily: 'Bebas Neue, sans-serif', letterSpacing: '0.1em' }}>
                    {campaign.title}
                  </h3>
                </div>
              </motion.a>
            ))}
          </motion.div>
        )}

        {/* View More Button */}
        <motion.div
          className="text-center mt-16"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5 }}
        >
          <motion.a
            href={activeTab === "youtube" ? "https://youtube.com" : "https://instagram.com"}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-3 px-10 py-4 border-2 border-[#1a1a1a] text-[#1a1a1a] hover:bg-[#1a1a1a] hover:text-[#F5EFE0] transition-all duration-300 text-sm tracking-wider group uppercase"
            whileHover={{ scale: 1.05, rotate: [0, -2, 2, 0] }}
            whileTap={{ scale: 0.95 }}
            style={{ fontFamily: 'Bebas Neue, sans-serif' }}
          >
            VIEW ALL ON {activeTab === "youtube" ? "YOUTUBE" : "INSTAGRAM"}
            <ExternalLink className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </motion.a>
        </motion.div>
      </div>
    </section>
  );
}