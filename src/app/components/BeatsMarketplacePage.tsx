import { motion } from "motion/react";
import { Link } from "react-router-dom";
import { Play, Download, ShoppingCart, Music2, Filter, Search } from "lucide-react";
import { useState } from "react";
import { Navigation } from "./Navigation";

export function BeatsMarketplacePage() {
  const [selectedGenre, setSelectedGenre] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");

  const genres = ["All", "Hip Hop", "Trap", "R&B", "Pop", "Drill", "Afrobeat", "Jazz"];

  const beats = [
    { id: 1, title: "Midnight Drive", genre: "Hip Hop", bpm: 140, key: "C Minor", price: "$29.99", plays: "12.5K" },
    { id: 2, title: "Summer Vibes", genre: "Pop", bpm: 128, key: "G Major", price: "$34.99", plays: "8.2K" },
    { id: 3, title: "Dark Energy", genre: "Trap", bpm: 145, key: "D Minor", price: "$39.99", plays: "15.1K" },
    { id: 4, title: "Soul Search", genre: "R&B", bpm: 90, key: "E♭ Major", price: "$29.99", plays: "6.8K" },
    { id: 5, title: "City Lights", genre: "Hip Hop", bpm: 135, key: "A Minor", price: "$32.99", plays: "10.3K" },
    { id: 6, title: "Smooth Jazz", genre: "Jazz", bpm: 110, key: "B♭ Major", price: "$27.99", plays: "5.4K" },
    { id: 7, title: "Block Party", genre: "Drill", bpm: 150, key: "F Minor", price: "$36.99", plays: "18.7K" },
    { id: 8, title: "Afro Fusion", genre: "Afrobeat", bpm: 120, key: "C Major", price: "$31.99", plays: "9.6K" },
    { id: 9, title: "Purple Haze", genre: "Trap", bpm: 142, key: "G Minor", price: "$38.99", plays: "14.2K" },
    { id: 10, title: "Moonlight", genre: "R&B", bpm: 85, key: "A Major", price: "$28.99", plays: "7.1K" },
    { id: 11, title: "Street Dreams", genre: "Hip Hop", bpm: 138, key: "D Minor", price: "$33.99", plays: "11.5K" },
    { id: 12, title: "Tropical Wave", genre: "Pop", bpm: 125, key: "F Major", price: "$35.99", plays: "8.9K" },
  ];

  const filteredBeats = beats.filter(beat => {
    const matchesGenre = selectedGenre === "All" || beat.genre === selectedGenre;
    const matchesSearch = beat.title.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesGenre && matchesSearch;
  });

  const fadeInUp = {
    initial: { opacity: 0, y: 60 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true },
    transition: { duration: 0.6 }
  };

  return (
    <div className="min-h-screen bg-[#F5EFE0]">
      <Navigation />
      
      {/* Hero Section */}
      <section className="pt-32 pb-20 px-6 bg-[#D4C5A5] relative overflow-hidden">
        <motion.div 
          className="absolute left-0 top-0 w-full h-full opacity-10"
          animate={{ 
            rotate: [0, 360]
          }}
          transition={{ duration: 50, repeat: Infinity, ease: "linear" }}
          style={{
            backgroundImage: 'radial-gradient(circle, #1a1a1a 2px, transparent 2px)',
            backgroundSize: '50px 50px'
          }}
        />

        <div className="max-w-6xl mx-auto relative z-10">
          <motion.div
            className="text-center"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <motion.div 
              className="inline-block mb-6 px-6 py-2 border-2 border-[#1a1a1a]/30 text-[#1a1a1a] text-xs tracking-[0.3em] uppercase"
              whileHover={{ scale: 1.05 }}
            >
              Premium Instrumentals
            </motion.div>
            <h1 className="text-7xl md:text-9xl tracking-tight mb-6" style={{ fontFamily: 'Bebas Neue, sans-serif' }}>
              BEATS MARKETPLACE
            </h1>
            <p className="text-xl text-[#1a1a1a]/70 max-w-3xl mx-auto mb-8" style={{ fontWeight: 300 }}>
              Discover high-quality beats crafted by professional producers. Licensed for commercial use with instant delivery.
            </p>

            {/* Search Bar */}
            <motion.div 
              className="max-w-2xl mx-auto mb-8"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
            >
              <div className="relative">
                <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-[#1a1a1a]/50" />
                <input
                  type="text"
                  placeholder="Search beats by title..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-12 pr-4 py-4 bg-[#F5EFE0] border-2 border-[#1a1a1a]/30 text-[#1a1a1a] placeholder-[#1a1a1a]/50 focus:outline-none focus:border-[#1a1a1a] transition-colors"
                  style={{ fontWeight: 300 }}
                />
              </div>
            </motion.div>

            {/* Genre Filter */}
            <motion.div 
              className="flex flex-wrap justify-center gap-3"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
            >
              {genres.map((genre) => (
                <button
                  key={genre}
                  onClick={() => setSelectedGenre(genre)}
                  className={`px-6 py-2 border-2 transition-all duration-300 ${
                    selectedGenre === genre
                      ? "bg-[#1a1a1a] text-[#F5EFE0] border-[#1a1a1a]"
                      : "bg-transparent text-[#1a1a1a] border-[#1a1a1a]/30 hover:border-[#1a1a1a]"
                  }`}
                  style={{ fontWeight: selectedGenre === genre ? 400 : 300 }}
                >
                  {genre}
                </button>
              ))}
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Beats Grid Section */}
      <section className="py-20 px-6 bg-[#F5EFE0]">
        <div className="max-w-7xl mx-auto">
          <div className="mb-8">
            <p className="text-[#1a1a1a]/70" style={{ fontWeight: 300 }}>
              Showing {filteredBeats.length} {filteredBeats.length === 1 ? 'beat' : 'beats'}
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredBeats.map((beat, index) => (
              <motion.div
                key={beat.id}
                className="bg-[#D4C5A5] border-2 border-[#1a1a1a]/30 p-8 relative overflow-hidden group hover:border-[#1a1a1a] transition-all duration-300"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ y: -5 }}
              >
                {/* Beat Icon Background */}
                <motion.div
                  className="absolute -right-8 -top-8 opacity-5"
                  animate={{ rotate: [0, 360] }}
                  transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                >
                  <Music2 className="w-32 h-32 text-[#1a1a1a]" />
                </motion.div>

                {/* Content */}
                <div className="relative z-10">
                  {/* Genre Badge */}
                  <div className="mb-4">
                    <span className="px-3 py-1 bg-[#1a1a1a] text-[#F5EFE0] text-xs tracking-wider">
                      {beat.genre}
                    </span>
                  </div>

                  {/* Title */}
                  <h3 className="text-3xl mb-4 tracking-tight" style={{ fontFamily: 'Bebas Neue, sans-serif' }}>
                    {beat.title}
                  </h3>

                  {/* Beat Details */}
                  <div className="grid grid-cols-3 gap-4 mb-6 pb-6 border-b border-[#1a1a1a]/20">
                    <div>
                      <p className="text-xs text-[#1a1a1a]/60 mb-1" style={{ fontWeight: 300 }}>BPM</p>
                      <p className="text-sm" style={{ fontWeight: 400 }}>{beat.bpm}</p>
                    </div>
                    <div>
                      <p className="text-xs text-[#1a1a1a]/60 mb-1" style={{ fontWeight: 300 }}>Key</p>
                      <p className="text-sm" style={{ fontWeight: 400 }}>{beat.key}</p>
                    </div>
                    <div>
                      <p className="text-xs text-[#1a1a1a]/60 mb-1" style={{ fontWeight: 300 }}>Plays</p>
                      <p className="text-sm" style={{ fontWeight: 400 }}>{beat.plays}</p>
                    </div>
                  </div>

                  {/* Price */}
                  <div className="mb-6">
                    <p className="text-4xl" style={{ fontFamily: 'Bebas Neue, sans-serif' }}>
                      {beat.price}
                    </p>
                  </div>

                  {/* Action Buttons */}
                  <div className="flex gap-3">
                    <motion.button
                      className="flex-1 px-4 py-3 bg-[#1a1a1a] text-[#F5EFE0] flex items-center justify-center gap-2 hover:bg-[#000000] transition-colors"
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                    >
                      <Play className="w-4 h-4" />
                      <span style={{ fontWeight: 300 }}>Play</span>
                    </motion.button>

                    <motion.button
                      className="px-4 py-3 border-2 border-[#1a1a1a]/30 text-[#1a1a1a] hover:border-[#1a1a1a] hover:bg-[#1a1a1a] hover:text-[#F5EFE0] transition-all"
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                    >
                      <ShoppingCart className="w-4 h-4" />
                    </motion.button>

                    <motion.button
                      className="px-4 py-3 border-2 border-[#1a1a1a]/30 text-[#1a1a1a] hover:border-[#1a1a1a] hover:bg-[#1a1a1a] hover:text-[#F5EFE0] transition-all"
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                    >
                      <Download className="w-4 h-4" />
                    </motion.button>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          {/* No Results Message */}
          {filteredBeats.length === 0 && (
            <motion.div
              className="text-center py-20"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
            >
              <Music2 className="w-20 h-20 text-[#1a1a1a]/20 mx-auto mb-4" />
              <h3 className="text-3xl mb-2" style={{ fontFamily: 'Bebas Neue, sans-serif' }}>
                No Beats Found
              </h3>
              <p className="text-[#1a1a1a]/70" style={{ fontWeight: 300 }}>
                Try adjusting your search or filter criteria
              </p>
            </motion.div>
          )}
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-6 bg-[#D4C5A5] border-t-2 border-[#1a1a1a]/20">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div {...fadeInUp}>
            <h2 className="text-6xl md:text-7xl tracking-tight mb-6" style={{ fontFamily: 'Bebas Neue, sans-serif' }}>
              Need a Custom Beat?
            </h2>
            <p className="text-xl text-[#1a1a1a]/70 mb-8" style={{ fontWeight: 300 }}>
              Work directly with our producers to create a unique sound tailored to your vision
            </p>
            <Link to="/">
              <motion.button
                className="px-12 py-4 bg-[#1a1a1a] text-[#F5EFE0] text-lg tracking-wider hover:bg-[#000000] transition-colors"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                CONTACT US
              </motion.button>
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  );
}