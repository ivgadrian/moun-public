import { motion } from "motion/react";
import { ArrowRight, Zap, Shield, TrendingUp, Users, Network, Sparkles } from "lucide-react";

interface HomePageProps {
  onNavigate: (page: string) => void;
}

export function HomePage({ onNavigate }: HomePageProps) {
  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section - Bold & Centered */}
      <section className="pt-40 pb-32 px-6 lg:px-8 bg-gradient-to-b from-[#FAFAFA] to-white relative overflow-hidden">
        {/* Subtle background pattern */}
        <div className="absolute inset-0 opacity-[0.03]">
          <div className="absolute top-20 left-10 w-96 h-96 rounded-full bg-[#2CBFAE] blur-3xl" />
          <div className="absolute bottom-20 right-10 w-96 h-96 rounded-full bg-[#F5B453] blur-3xl" />
        </div>

        <div className="max-w-6xl mx-auto text-center relative z-10">
          {/* Launch badge */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white border border-gray-200 shadow-sm mb-8"
          >
            <Sparkles className="text-[#2CBFAE]" size={16} />
            <span className="text-sm text-gray-700">Intelligence for independent businesses</span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-6xl lg:text-8xl tracking-tight text-[#1a1a1a] mb-8 leading-[1.05]"
          >
            Your business copilot.
            <br />
            <span className="bg-gradient-to-r from-[#2CBFAE] to-[#F5B453] bg-clip-text text-transparent">
              Always running.
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-2xl text-gray-600 mb-12 max-w-3xl mx-auto leading-relaxed"
          >
            Know your customers, understand the market and grow with insight-driven campaigns. No more guesswork.
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-12"
          >
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => onNavigate("merchants")}
              className="px-10 py-5 bg-[#1a1a1a] text-white hover:bg-[#F5B453] transition-all duration-300 rounded-xl inline-flex items-center gap-2 shadow-xl text-lg w-full sm:w-auto justify-center"
            >
              For Merchants
              <ArrowRight size={22} />
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => onNavigate("consumers")}
              className="px-10 py-5 bg-white text-[#1a1a1a] hover:bg-[#2CBFAE] hover:text-white transition-all duration-300 rounded-xl inline-flex items-center gap-2 shadow-xl text-lg w-full sm:w-auto justify-center"
            >
              For Consumers
              <ArrowRight size={22} />
            </motion.button>
          </motion.div>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="text-sm text-gray-500"
          >
            No ads. No permanent discounts. Opt-in by design.
          </motion.p>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 px-6 lg:px-8 bg-white border-y border-gray-100">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-3 gap-12">

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="text-center"
            >
              <div className="text-5xl lg:text-6xl mb-3 bg-gradient-to-r from-[#2CBFAE] to-[#F5B453] bg-clip-text text-transparent">
                0%
              </div>
              <div className="text-gray-600">Setup Friction</div>
              <div className="text-sm text-gray-500 mt-2">QR code scan, that's it</div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="text-center"
            >
              <div className="text-5xl lg:text-6xl mb-3 bg-gradient-to-r from-[#2CBFAE] to-[#F5B453] bg-clip-text text-transparent">
                ∞
              </div>
              <div className="text-gray-600">Cross-Merchant Value</div>
              <div className="text-sm text-gray-500 mt-2">Earn at one, spend at another</div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="text-center"
            >
              <div className="text-5xl lg:text-6xl mb-3 bg-gradient-to-r from-[#2CBFAE] to-[#F5B453] bg-clip-text text-transparent">
                100%
              </div>
              <div className="text-gray-600">Network Effect</div>
              <div className="text-sm text-gray-500 mt-2">Every merchant amplifies every other</div>
            </motion.div>
            
          </div>
        </div>
      </section>

      {/* Problem Section */}
      <section className="py-24 px-6 lg:px-8 bg-white">
        <div className="max-w-6xl mx-auto">
          {/* Title and description outside */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >

            <h2 className="text-5xl lg:text-6xl tracking-tight text-[#1a1a1a] mb-6">
              The relationship between merchants and customers is broken
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              The market is flooded with brand locked and outdated loyalty tools, with no clear value.
            </p>
          </motion.div>

          {/* Card with only bullet points */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <div className="grid md:grid-cols-3 gap-6 max-w-7xl mx-auto">
              {/* Card 1 */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.3 }}
                className="bg-white rounded-2xl p-8 border border-red-100 hover:border-red-200 transition-all hover:shadow-lg flex flex-col"
              >
                <div className="w-12 h-12 rounded-xl bg-red-50 flex items-center justify-center flex-shrink-0 mb-6">
                  <div className="w-3 h-3 rounded-full bg-red-400"></div>
                </div>
                <p className="text-base text-gray-700 leading-relaxed">
                  Traditional loyalty cards lock value inside silos. One merchant, one reward system, minimal network effects.
                </p>
              </motion.div>

              {/* Card 2 */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.4 }}
                className="bg-white rounded-2xl p-8 border border-red-100 hover:border-red-200 transition-all hover:shadow-lg flex flex-col"
              >
                <div className="w-12 h-12 rounded-xl bg-red-50 flex items-center justify-center flex-shrink-0 mb-6">
                  <div className="w-3 h-3 rounded-full bg-red-400"></div>
                </div>
                <p className="text-base text-gray-700 leading-relaxed">
                  Merchants spend thousands on customer acquisition, but have no real insight into behavior or preferences.
                </p>
              </motion.div>

              {/* Card 3 */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.5 }}
                className="bg-white rounded-2xl p-8 border border-red-100 hover:border-red-200 transition-all hover:shadow-lg flex flex-col"
              >
                <div className="w-12 h-12 rounded-xl bg-red-50 flex items-center justify-center flex-shrink-0 mb-6">
                  <div className="w-3 h-3 rounded-full bg-red-400"></div>
                </div>
                <p className="text-base text-gray-700 leading-relaxed">
                  Consumers juggle dozens of apps and cards, each with expiring points they will never use.
                </p>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* How it Works - Visual Flow */}
      <section className="py-24 px-6 lg:px-8 bg-[#FAFAFA]">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-20"
          >
            <h2 className="text-5xl lg:text-6xl tracking-tight text-[#1a1a1a] mb-6">
              MOUN can fix it
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              A continuous cycle that creates long-lasting relationships between merchants and consumers
            </p>
          </motion.div>

          <div className="grid lg:grid-cols-4 gap-12">
            {/* Step 1: Visit */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="relative"
            >
              <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-[#2CBFAE] to-[#24a89a] flex items-center justify-center text-white text-2xl mb-6 shadow-lg">
                1
              </div>
              <h3 className="text-2xl text-[#1a1a1a] mb-3">Visit</h3>
              <p className="text-gray-600 leading-relaxed">
                A customer interacts with any partner business in the MOUN network - whether in a physical location or online.
              </p>
              {/* Arrow for desktop */}
              <div className="hidden lg:block absolute top-8 -right-6 text-gray-300">
                <ArrowRight size={28} />
              </div>
            </motion.div>

            {/* Step 2: Spend */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="relative"
            >
              <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-[#F5B453] to-[#e6a03f] flex items-center justify-center text-white text-2xl mb-6 shadow-lg">
                2
              </div>
              <h3 className="text-2xl text-[#1a1a1a] mb-3">Spend</h3>
              <p className="text-gray-600 leading-relaxed">
                They make a purchase: a coffee, a book, a class. Just like they normally would, no extra steps.
              </p>
              {/* Arrow for desktop */}
              <div className="hidden lg:block absolute top-8 -right-6 text-gray-300">
                <ArrowRight size={28} />
              </div>
            </motion.div>

            {/* Step 3: Earn */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="relative"
            >
              <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-[#2CBFAE] to-[#24a89a] flex items-center justify-center text-white text-2xl mb-6 shadow-lg">
                3
              </div>
              <h3 className="text-2xl text-[#1a1a1a] mb-3">Earn</h3>
              <p className="text-gray-600 leading-relaxed">
                At checkout, they scan a simple QR code and instantly earn and redeem tokens. No app download, no signup forms.
              </p>
              {/* Arrow for desktop */}
              <div className="hidden lg:block absolute top-8 -right-6 text-gray-300">
                <ArrowRight size={28} />
              </div>
            </motion.div>

            {/* Step 4: Attract */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.3 }}
            >
              <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-[#F5B453] to-[#e6a03f] flex items-center justify-center text-white text-2xl mb-6 shadow-lg">
                4
              </div>
              <h3 className="text-2xl text-[#1a1a1a] mb-3">Engage</h3>
              <p className="text-gray-600 leading-relaxed">
                Merchants use insights to create targeted campaigns, bringing customers back with personalized offers that actually resonate.
              </p>
            </motion.div>
          </div>

          {/* MOUN back indicator */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.5 }}
            className="mt-16 pt-12 border-t border-gray-200"
          >
            <div className="flex items-center justify-center gap-4 text-gray-500">
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
                className="w-10 h-10 rounded-full border-2 border-dashed border-[#2CBFAE] flex items-center justify-center"
              >
                <ArrowRight size={18} className="text-[#2CBFAE]" />
              </motion.div>
              <p className="text-lg">
                And the <span className="text-[#2CBFAE]">loop</span> continues, creating compounding value for everyone
              </p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Key Features Grid */}
      <section className="py-24 px-6 lg:px-8 bg-white">
        <div className="max-w-6xl mx-auto">
          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="text-5xl lg:text-6xl tracking-tight text-[#1a1a1a] mb-6">
              Built different
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Not another loyalty program. A full redesign of how value flows between merchants and consumers.
            </p>
          </motion.div>

          {/* Features List */}
          <div className="border-t border-gray-100">
            <div className="grid md:grid-cols-2 lg:grid-cols-3">
              {/* Feature 1: Network Effect */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5 }}
                className="flex flex-col gap-5 py-10 pr-8 border-t border-gray-100"
              >
                <Network className="text-[#2CBFAE]" size={24} strokeWidth={1.5} />
                <div className="flex flex-col gap-3">
                  <h3 className="text-lg text-[#1a1a1a]">Network Effect</h3>
                  <p className="text-sm text-gray-600 leading-relaxed">
                    Every new merchant makes the network more valuable for everyone. Growth compounds naturally.
                  </p>
                </div>
              </motion.div>

              {/* Feature 2: Zero Friction */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.1 }}
                className="flex flex-col gap-5 py-10 pr-8 border-t border-gray-100"
              >
                <Zap className="text-[#F5B453]" size={24} strokeWidth={1.5} />
                <div className="flex flex-col gap-3">
                  <h3 className="text-lg text-[#1a1a1a]">Zero Friction</h3>
                  <p className="text-sm text-gray-600 leading-relaxed">
                    QR code at checkout. That's it. No app downloads, no lengthy signups, no barriers to entry.
                  </p>
                </div>
              </motion.div>

              {/* Feature 3: Privacy First */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.2 }}
                className="flex flex-col gap-5 py-10 pr-8 border-t border-gray-100"
              >
                <Shield className="text-[#2CBFAE]" size={24} strokeWidth={1.5} />
                <div className="flex flex-col gap-3">
                  <h3 className="text-lg text-[#1a1a1a]">Privacy First</h3>
                  <p className="text-sm text-gray-600 leading-relaxed">
                    Opt-in by design. Full transparency. Customers data stays with them. No intrusive tracking, no surveillance.
                  </p>
                </div>
              </motion.div>

              {/* Feature 4: Real Insights */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.3 }}
                className="flex flex-col gap-5 py-10 pr-8 border-t border-gray-100"
              >
                <TrendingUp className="text-[#F5B453]" size={24} strokeWidth={1.5} />
                <div className="flex flex-col gap-3">
                  <h3 className="text-lg text-[#1a1a1a]">Real Insights</h3>
                  <p className="text-sm text-gray-600 leading-relaxed">
                    Merchants get actionable data on customer behavior, preferences and cross-visit patterns.
                  </p>
                </div>
              </motion.div>

              {/* Feature 5: Cross-Merchant */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.4 }}
                className="flex flex-col gap-5 py-10 pr-8 border-t border-gray-100"
              >
                <Users className="text-[#2CBFAE]" size={24} strokeWidth={1.5} />
                <div className="flex flex-col gap-3">
                  <h3 className="text-lg text-[#1a1a1a]">Cross-Merchant Value</h3>
                  <p className="text-sm text-gray-600 leading-relaxed">
                    Earn at the coffee shop, spend at the bookstore. True flexibility across the entire network.
                  </p>
                </div>
              </motion.div>

              {/* Feature 6: No Race to Bottom */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.5 }}
                className="flex flex-col gap-5 py-10 pr-8 border-t border-gray-100"
              >
                <Sparkles className="text-[#F5B453]" size={24} strokeWidth={1.5} />
                <div className="flex flex-col gap-3">
                  <h3 className="text-lg text-[#1a1a1a]">Sustainable Model</h3>
                  <p className="text-sm text-gray-600 leading-relaxed">
                    Not about discounts. It's about building genuine relationships and creating long-lasting value.
                  </p>
                </div>
              </motion.div>
            </div>
          </div>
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
            <p className="text-xl text-gray-300 mb-12 max-w-2xl mx-auto">
              Whether you are a merchant looking to grow or a consumer seeking real value, MOUN is built for you.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => onNavigate("merchants")}
                className="px-10 py-5 bg-white text-[#1a1a1a] hover:bg-[#F5B453] hover:text-white transition-all duration-300 rounded-xl inline-flex items-center gap-2 shadow-xl text-lg w-full sm:w-auto justify-center"
              >
                I'm a merchant
                <ArrowRight size={22} />
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => onNavigate("consumers")}
                className="px-10 py-5 bg-white text-[#1a1a1a] hover:bg-[#2CBFAE] hover:text-white transition-all duration-300 rounded-xl inline-flex items-center gap-2 shadow-xl text-lg w-full sm:w-auto justify-center"
              >
                I'm a consumer
                <ArrowRight size={22} />
              </motion.button>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}