import { motion } from "motion/react";
import { MapPin, Store, Coffee, ShoppingBag, Utensils, Sparkles, ArrowRight, Network, Users, Search } from "lucide-react";
import { useState } from "react";

interface PartnerNetworkPageProps {
  onNavigate: (page: string) => void;
}

export function PartnerNetworkPage({ onNavigate }: PartnerNetworkPageProps) {
  const [showAllPartners, setShowAllPartners] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");

  const allPartners = [
    {
      name: "Origo Coffee Shop",
      category: "Specialty Coffee",
      location: "Bucharest, Romania",
      icon: Coffee,
      color: "#2CBFAE",
      members: "3.2k"
    },
    {
      name: "Verde Bistro",
      category: "Healthy Dining",
      location: "Bucharest, Romania",
      icon: Utensils,
      color: "#F5B453",
      members: "1.7k"
    },
    {
      name: "Nespresso Boutique",
      category: "Premium Coffee",
      location: "Bucharest, Romania",
      icon: Store,
      color: "#2CBFAE",
      members: "3.1k"
    },
    {
      name: "Pâine și Vin",
      category: "Wine & Deli",
      location: "Bucharest, Romania",
      icon: ShoppingBag,
      color: "#F5B453",
      members: "2.3k"
    },
    {
      name: "Boiler Coffee Shop",
      category: "Specialty Coffee",
      location: "Bucharest, Romania",
      icon: Coffee,
      color: "#2CBFAE",
      members: "20.5k"
    },
    {
      name: "STEAM Coffee Shop",
      category: "Specialty Coffee",
      location: "Bucharest, Romania",
      icon: Coffee,
      color: "#F5B453",
      members: "2.8k"
    },
    {
      name: "5 to go",
      category: "Bakery & Café",
      location: "Bucharest, Romania",
      icon: Coffee,
      color: "#2CBFAE",
      members: "2.1k"
    },
    {
      name: "Ted's Coffee Co.",
      category: "Bakery & Café",
      location: "Bucharest, Romania",
      icon: Store,
      color: "#F5B453",
      members: "1.9k"
    },
    {
      name: "Cărturești Carusel",
      category: "Bookstore & Café",
      location: "Bucharest, Romania",
      icon: ShoppingBag,
      color: "#2CBFAE",
      members: "4.5k"
    },
    {
      name: "The Urbanist",
      category: "Restaurant & Bar",
      location: "Bucharest, Romania",
      icon: Utensils,
      color: "#F5B453",
      members: "3.7k"
    },
  ];

  // Filter partners based on search query
  const filteredPartners = allPartners.filter(partner => {
    const query = searchQuery.toLowerCase();
    return (
      partner.name.toLowerCase().includes(query) ||
      partner.category.toLowerCase().includes(query)
    );
  });

  // Display either filtered results or default view
  const displayedPartners = searchQuery 
    ? filteredPartners 
    : (showAllPartners ? allPartners : allPartners.slice(4));

  const stats = [
    { label: "Active Partners", value: "50+", gradient: "from-[#2CBFAE] to-[#24a89a]" },
    { label: "Cities Covered", value: "12", gradient: "from-[#F5B453] to-[#e6a03f]" },
    { label: "Total Members", value: "25k+", gradient: "from-[#2CBFAE] to-[#24a89a]" },
    { label: "Rewards Earned", value: "€125k", gradient: "from-[#F5B453] to-[#e6a03f]" },
  ];

  const categories = [
    { name: "Coffee & Cafés", count: 12, icon: Coffee },
    { name: "Restaurants & Dining", count: 18, icon: Utensils },
    { name: "Retail & Shopping", count: 15, icon: ShoppingBag },
    { name: "Wellness & Beauty", count: 8, icon: Sparkles },
  ];

  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="pt-40 pb-32 px-6 lg:px-8 bg-gradient-to-b from-[#FAFAFA] to-white relative overflow-hidden">
        {/* Subtle background pattern */}
        <div className="absolute inset-0 opacity-[0.03]">
          <div className="absolute top-20 left-10 w-96 h-96 rounded-full bg-[#2CBFAE] blur-3xl" />
          <div className="absolute bottom-20 right-10 w-96 h-96 rounded-full bg-[#F5B453] blur-3xl" />
        </div>

        <div className="max-w-6xl mx-auto text-center relative z-10">
          {/* Badge */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white border border-gray-200 shadow-sm mb-8"
          >
            <Network className="text-[#2CBFAE]" size={16} />
            <span className="text-sm text-gray-700">Partner Network</span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-6xl lg:text-8xl tracking-tight text-[#1a1a1a] mb-8 leading-[1.05]"
          >
            Slected shops.
            <br />
            <span className="bg-gradient-to-r from-[#2CBFAE] to-[#F5B453] bg-clip-text text-transparent">
              Endless benefits.
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-2xl text-gray-600 mb-12 max-w-3xl mx-auto leading-relaxed"
          >
            Discover local businesses connected through MOUN. Earn at one, spend at another. Your rewards work everywhere.
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-4"
          >
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => onNavigate("consumers")}
              className="px-10 py-5 bg-[#1a1a1a] text-white hover:bg-[#2CBFAE] transition-all duration-300 rounded-xl inline-flex items-center gap-2 shadow-xl text-lg w-full sm:w-auto justify-center"
            >
              Start earning rewards
              <ArrowRight size={22} />
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => onNavigate("join-program")}
              className="px-10 py-5 bg-white text-[#1a1a1a] border-2 border-gray-200 hover:border-[#2CBFAE] transition-all duration-300 rounded-xl inline-flex items-center gap-2 shadow-lg text-lg w-full sm:w-auto justify-center"
            >
              Become a partner
              <ArrowRight size={22} />
            </motion.button>
          </motion.div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 px-6 lg:px-8 bg-white border-y border-gray-100">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="text-center"
              >
                <div className={`text-5xl lg:text-6xl mb-3 bg-gradient-to-r ${stat.gradient} bg-clip-text text-transparent`}>
                  {stat.value}
                </div>
                <div className="text-gray-600">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Categories Section */}
      <section className="py-24 px-6 lg:px-8 bg-[#FAFAFA]">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="text-5xl lg:text-6xl tracking-tight text-[#1a1a1a] mb-6">
              Browse by category
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Find the perfect partner for every part of your day
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {categories.map((category, index) => {
              const Icon = category.icon;
              return (
                <motion.div
                  key={category.name}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="bg-white rounded-2xl p-8 border border-gray-100 hover:border-[#2CBFAE] hover:shadow-lg transition-all cursor-pointer group"
                >
                  <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-[#2CBFAE] to-[#24a89a] flex items-center justify-center mb-6 shadow-md group-hover:scale-110 transition-transform">
                    <Icon className="text-white" size={28} />
                  </div>
                  <h3 className="text-xl text-[#1a1a1a] mb-2">{category.name}</h3>
                  <p className="text-sm text-gray-500">{category.count} partners</p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Featured Partners */}
      <section className="py-24 px-6 lg:px-8 bg-white">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="text-5xl lg:text-6xl tracking-tight text-[#1a1a1a] mb-6">
              Featured partners
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Meet some of the local businesses building the MOUN network
            </p>
          </motion.div>

          {/* Search Bar */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="mb-12 max-w-2xl mx-auto"
          >
            <div className="relative">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
              <input
                type="text"
                placeholder="Search partners by name or category..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-12 pr-4 py-4 bg-white border-2 border-gray-200 rounded-xl focus:outline-none focus:border-[#2CBFAE] transition-colors text-[#1a1a1a] placeholder:text-gray-400"
              />
            </div>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {displayedPartners.map((partner, index) => {
              const Icon = partner.icon;
              return (
                <motion.div
                  key={partner.name}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="bg-white rounded-2xl border border-gray-100 hover:border-[#2CBFAE] hover:shadow-xl transition-all overflow-hidden group"
                >
                  {/* Card Header with Gradient */}
                  <div
                    className="h-32 flex items-center justify-center relative overflow-hidden"
                    style={{
                      background: `linear-gradient(135deg, ${partner.color}20 0%, ${partner.color}40 100%)`
                    }}
                  >
                    <div
                      className="w-16 h-16 rounded-xl flex items-center justify-center shadow-lg"
                      style={{ backgroundColor: partner.color }}
                    >
                      <Icon className="text-white" size={32} />
                    </div>
                  </div>

                  {/* Card Content */}
                  <div className="p-6">
                    <div className="mb-4">
                      <h3 className="text-xl text-[#1a1a1a] mb-2">{partner.name}</h3>
                      <p className="text-sm text-gray-500 mb-1">{partner.category}</p>
                      <div className="flex items-center gap-2 text-xs text-gray-400">
                        <MapPin size={14} />
                        <span>{partner.location}</span>
                      </div>
                    </div>

                    {/* Stats */}
                    <div className="flex items-center justify-between pt-4 border-t border-gray-100">
                      <div className="flex items-center gap-2 text-sm text-gray-600">
                        <Users size={16} />
                        <span>{partner.members} members</span>
                      </div>
                      <button className="text-[#2CBFAE] hover:text-[#24a89a] transition-colors">
                        <ArrowRight size={20} />
                      </button>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>

          {/* No results message */}
          {displayedPartners.length === 0 && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="text-center py-16"
            >
              <p className="text-xl text-gray-500 mb-2">No partners found</p>
              <p className="text-gray-400">Try adjusting your search terms</p>
            </motion.div>
          )}

          {/* View All Button - Hide when searching */}
          {!searchQuery && (
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="text-center mt-12"
            >
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setShowAllPartners(!showAllPartners)}
                className="px-8 py-4 bg-white text-[#1a1a1a] border-2 border-gray-200 hover:border-[#2CBFAE] hover:bg-[#2CBFAE] hover:text-white transition-all duration-300 rounded-xl inline-flex items-center gap-2"
              >
                {showAllPartners ? "Show less" : "View all partners"}
                <ArrowRight size={20} />
              </motion.button>
            </motion.div>
          )}
        </div>
      </section>

      {/* Final CTA */}
        <section className="py-32 px-6 lg:px-8 bg-gradient-to-br from-[#1a1a1a] via-[#2a2a2a] to-[#1a1a1a] relative overflow-hidden">
        {/* Glow effects */}
        <div className="absolute inset-0 opacity-20">
          <div className="absolute top-0 left-1/4 w-96 h-96 rounded-full bg-[#2CBFAE] blur-3xl" />
          <div className="absolute bottom-0 right-1/4 w-96 h-96 rounded-full bg-[#F5B453] blur-3xl" />
        </div>

        <div className="max-w-4xl mx-auto text-center relative z-10">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-5xl lg:text-6xl tracking-tight text-white mb-6">
              Ready to join the network?
            </h2>
            <p className="text-xl text-white/90 mb-12 max-w-2xl mx-auto">
              Become part of a growing community of local businesses building the future of loyalty.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => onNavigate("join-program")}
                className="px-10 py-5 bg-white text-[#1a1a1a] hover:bg-[#F5B453] hover:text-white transition-all duration-300 rounded-xl inline-flex items-center gap-2 shadow-xl text-lg w-full sm:w-auto justify-center"
              >
                Apply to join
                <ArrowRight size={22} />
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => onNavigate("merchants")}
                className="px-10 py-5 bg-transparent text-white border-2 border-white/30 hover:bg-white/10 hover:border-white transition-all duration-300 rounded-xl inline-flex items-center gap-2 text-lg w-full sm:w-auto justify-center"
              >
                Learn more
                <ArrowRight size={22} />
              </motion.button>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}