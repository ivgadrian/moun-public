import { ArrowRight, Check, Smartphone, Shield, QrCode, Zap, Gift, Wallet, TrendingUp, Sparkles, Users, Network } from "lucide-react";
import { motion } from "motion/react";

interface ConsumersPageProps {
  onNavigate: (page: string) => void;
}

export function ConsumersPage({ onNavigate }: ConsumersPageProps) {
  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section - Bold & Centered */}
      <section className="pt-40 pb-32 px-6 lg:px-8 bg-gradient-to-b from-[#FAFAFA] to-white relative overflow-hidden">
        {/* Subtle background pattern */}
        <div className="absolute inset-0 opacity-[0.03]">
          <div className="absolute top-20 left-10 w-96 h-96 rounded-full bg-[#2CBFAE] blur-3xl" />
        </div>

        <div className="max-w-6xl mx-auto text-center relative z-10">
          {/* Badge */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white border border-gray-200 shadow-sm mb-8"
          >
            <Users className="text-[#2CBFAE]" size={16} />
            <span className="text-sm text-gray-700">For Consumers</span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-6xl lg:text-8xl tracking-tight text-[#1a1a1a] mb-8 leading-[1.05]"
          >
            Rewards everywhere.
            <br />
            <span className="bg-gradient-to-r from-[#2CBFAE] to-[#F5B453] bg-clip-text text-transparent">
              Friction nowhere.
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-2xl text-gray-600 mb-12 max-w-3xl mx-auto leading-relaxed"
          >
            No apps to download. No accounts to start. Just scan, earn and redeem across the entire MOUN network.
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
              onClick={() => onNavigate("partner-network")}
              className="px-10 py-5 bg-[#1a1a1a] text-white hover:bg-[#2CBFAE] transition-all duration-300 rounded-xl inline-flex items-center gap-2 shadow-xl text-lg w-full sm:w-auto justify-center"
            >
              See partner brands
              <ArrowRight size={22} />
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-10 py-5 bg-white text-[#1a1a1a] border-2 border-gray-200 hover:border-[#2CBFAE] transition-all duration-300 rounded-xl inline-flex items-center gap-2 shadow-lg text-lg w-full sm:w-auto justify-center"
            >
              How it works
              <ArrowRight size={22} />
            </motion.button>
          </motion.div>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="text-sm text-gray-500"
          >
            Free forever. No signup required to start.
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
                Zero apps
              </div>
              <div className="text-gray-600">No downloads</div>
              <div className="text-sm text-gray-500 mt-2">Just your phone camera</div>
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="text-center"
            >
              <div className="text-5xl lg:text-6xl mb-3 bg-gradient-to-r from-[#2CBFAE] to-[#F5B453] bg-clip-text text-transparent">
                One wallet
              </div>
              <div className="text-gray-600">All your rewards</div>
              <div className="text-sm text-gray-500 mt-2">Across every partner brand</div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="text-center"
            >
              <div className="text-5xl lg:text-6xl mb-3 bg-gradient-to-r from-[#2CBFAE] to-[#F5B453] bg-clip-text text-transparent">
                100%
              </div>
              <div className="text-gray-600">Privacy Protected</div>
              <div className="text-sm text-gray-500 mt-2">Opt-in by design, always</div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Phone Mockup Section */}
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
              Your wallet, reimagined
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              One simple interface. All your rewards. Every partner brand.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            {/* Phone mockup showing consumer app */}
            <div className="relative mx-auto w-80 h-[640px] bg-white rounded-[3rem] shadow-2xl border-8 border-gray-900 overflow-hidden">
              {/* Phone screen */}
              <div className="h-full bg-gradient-to-b from-white to-gray-50 p-6 flex flex-col">
                {/* Status bar */}
                <div className="flex justify-between items-center mb-8">
                  <div className="text-xs">9:41</div>
                  <div className="flex gap-1">
                    <div className="w-4 h-3 bg-gray-300 rounded-sm" />
                    <div className="w-4 h-3 bg-gray-300 rounded-sm" />
                    <div className="w-4 h-3 bg-gray-900 rounded-sm" />
                  </div>
                </div>

                {/* Logo */}
                <div className="text-2xl tracking-tight text-[#1a1a1a] mb-8">MOUN</div>

                {/* Balance card */}
                <motion.div
                  initial={{ scale: 0.9, opacity: 0 }}
                  whileInView={{ scale: 1, opacity: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: 0.3 }}
                  className="bg-gradient-to-br from-[#2CBFAE] to-[#229b8d] rounded-3xl p-6 mb-6 shadow-lg"
                >
                  <p className="text-white/80 text-sm mb-2">Total Value Saved</p>
                  <p className="text-white text-5xl mb-4">€24.50</p>
                  <div className="flex items-center gap-2 text-white/90 text-sm">
                    <TrendingUp size={16} />
                    <span>Tokens redeemed across 5 partners</span>
                  </div>
                </motion.div>

                {/* Recent activity */}
                <motion.div
                  initial={{ y: 20, opacity: 0 }}
                  whileInView={{ y: 0, opacity: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: 0.5 }}
                  className="flex-1"
                >
                  <p className="text-xs text-gray-500 mb-3">Recent Activity</p>
                  <div className="space-y-3">
                    <div className="flex items-center justify-between bg-white rounded-xl p-3 shadow-sm">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-lg bg-[#2CBFAE] flex items-center justify-center text-white">
                          C
                        </div>
                        <div>
                          <p className="text-sm text-[#1a1a1a]">Daily Grind</p>
                          <p className="text-xs text-gray-500">Today, 9:15 AM</p>
                        </div>
                      </div>
                      <p className="text-sm text-[#2CBFAE]">+€3.20</p>
                    </div>

                    <div className="flex items-center justify-between bg-white rounded-xl p-3 shadow-sm">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-lg bg-[#F5B453] flex items-center justify-center text-white">
                          B
                        </div>
                        <div>
                          <p className="text-sm text-[#1a1a1a]">Book Corner</p>
                          <p className="text-xs text-gray-500">Yesterday</p>
                        </div>
                      </div>
                      <p className="text-sm text-gray-600">-€12.00</p>
                    </div>
                  </div>
                </motion.div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* How it Works */}
      <section className="py-24 px-6 lg:px-8 bg-white">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-20"
          >
            <h2 className="text-5xl lg:text-6xl tracking-tight text-[#1a1a1a] mb-6">
              Simple by design
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Three steps to start earning and redeeming tokens across the entire network
            </p>
          </motion.div>

          <div className="grid lg:grid-cols-3 gap-12">
            {/* Step 1 */}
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
              <h3 className="text-2xl text-[#1a1a1a] mb-3">Visit a brand</h3>
              <p className="text-gray-600 leading-relaxed mb-6">
                Make a purchase at any MOUN partner location. Browse all partners on our network.
              </p>
              <div className="flex items-center gap-2 text-sm text-gray-500">
                <Network size={16} />
                <span>Growing list of local businesses</span>
              </div>
              {/* Arrow for desktop */}
              <div className="hidden lg:block absolute top-8 -right-6 text-gray-300">
                <ArrowRight size={28} />
              </div>
            </motion.div>

            {/* Step 2 */}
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
              <h3 className="text-2xl text-[#1a1a1a] mb-3">Scan the QR code</h3>
              <p className="text-gray-600 leading-relaxed mb-6">
                At checkout, scan the merchant's QR code with your phone. Tokens will be added instantly.
              </p>
              <div className="flex items-center gap-2 text-sm text-gray-500">
                <QrCode size={16} />
                <span>Works with any smartphone camera</span>
              </div>
              {/* Arrow for desktop */}
              <div className="hidden lg:block absolute top-8 -right-6 text-gray-300">
                <ArrowRight size={28} />
              </div>
            </motion.div>

            {/* Step 3 */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.2 }}
            >
              <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-[#2CBFAE] to-[#24a89a] flex items-center justify-center text-white text-2xl mb-6 shadow-lg">
                3
              </div>
              <h3 className="text-2xl text-[#1a1a1a] mb-3">Redeem anywhere</h3>
              <p className="text-gray-600 leading-relaxed mb-6">
                Use your tokens at any partner in the network. Earn at one place, redeem at another.
              </p>
              <div className="flex items-center gap-2 text-sm text-gray-500">
                <Wallet size={16} />
                <span>Cross-merchant freedom</span>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Why Consumers Love MOUN */}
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
              Why consumers love MOUN
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Loyalty that respects your time, privacy and intelligence
            </p>
          </motion.div>

          {/* Features List */}
          <div className="border-t border-gray-100">
            <div className="grid md:grid-cols-2 lg:grid-cols-3">
              {/* Feature 1: No App Required */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.3 }}
                className="flex flex-col gap-5 py-10 pr-8 border-t border-gray-100"
              >
                <Smartphone className="text-[#F5B453]" size={24} strokeWidth={1.5} />
                <div className="flex flex-col gap-3">
                  <h3 className="text-lg text-[#1a1a1a]">No App Required</h3>
                  <p className="text-sm text-gray-600 leading-relaxed">
                    Your phone's camera is all you need. No downloads, no friction.
                  </p>
                </div>
              </motion.div>
              
              {/* Feature 2: Instant Rewards */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5 }}
                className="flex flex-col gap-5 py-10 pr-8 border-t border-gray-100"
              >
                <Gift className="text-[#2CBFAE]" size={24} strokeWidth={1.5} />
                <div className="flex flex-col gap-3">
                  <h3 className="text-lg text-[#1a1a1a]">Instant Tokens</h3>
                  <p className="text-sm text-gray-600 leading-relaxed">
                    Scan and earn immediately. No waiting, no processing delays, no fine print.
                  </p>
                </div>
              </motion.div>

              {/* Feature 3: Universal Currency */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.1 }}
                className="flex flex-col gap-5 py-10 pr-8 border-t border-gray-100"
              >
                <Network className="text-[#F5B453]" size={24} strokeWidth={1.5} />
                <div className="flex flex-col gap-3">
                  <h3 className="text-lg text-[#1a1a1a]">Universal Currency</h3>
                  <p className="text-sm text-gray-600 leading-relaxed">
                    One wallet for all tokens. Earn at the coffee shop, redeem at the bookstore.
                  </p>
                </div>
              </motion.div>

              {/* Feature 4: AI Insights */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.4 }}
                className="flex flex-col gap-5 py-10 pr-8 border-t border-gray-100"
              >
                <Zap className="text-[#2CBFAE]" size={24} strokeWidth={1.5} />
                <div className="flex flex-col gap-3">
                  <h3 className="text-lg text-[#1a1a1a]">AI Insights</h3>
                  <p className="text-sm text-gray-600 leading-relaxed">
                    Recommendations and insights that help you save more, not noise you have to manage.
                  </p>
                </div>
              </motion.div>
              
              {/* Feature 5: Community Support */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.5 }}
                className="flex flex-col gap-5 py-10 pr-8 border-t border-gray-100"
              >
                <Sparkles className="text-[#F5B453]" size={24} strokeWidth={1.5} />
                <div className="flex flex-col gap-3">
                  <h3 className="text-lg text-[#1a1a1a]">Support Local</h3>
                  <p className="text-sm text-gray-600 leading-relaxed">
                    Every scan supports independent merchants in your community.
                  </p>
                </div>
              </motion.div>

              {/* Feature 6: Privacy First */}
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
                    No tracking. No surveillance. Your data stays yours, always opt-in.
                  </p>
                </div>
              </motion.div>
              
            </div>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-32 px-6 lg:px-8 bg-gradient-to-br from-[#2CBFAE] via-[#24a89a] to-[#2CBFAE] relative overflow-hidden">
        {/* Subtle pattern */}
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-0 left-1/4 w-96 h-96 rounded-full bg-white blur-3xl" />
          <div className="absolute bottom-0 right-1/4 w-96 h-96 rounded-full bg-white blur-3xl" />
        </div>

        <div className="max-w-4xl mx-auto text-center relative z-10">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-5xl lg:text-6xl tracking-tight text-white mb-6">
              Start earning today
            </h2>
            <p className="text-xl text-white/90 mb-12 max-w-2xl mx-auto">
              Visit any MOUN partner and scan to begin. It's that simple.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => onNavigate("partner-network")}
                className="px-10 py-5 bg-white text-[#1a1a1a] hover:bg-[#1B2E51] hover:text-white transition-all duration-300 rounded-xl inline-flex items-center gap-2 shadow-xl text-lg w-full sm:w-auto justify-center"
              >
                Find partners near you
                <ArrowRight size={22} />
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => onNavigate("merchants")}
                className="px-10 py-5 bg-transparent text-[#1a1a1a] border-2 border-gray-200 hover:bg-[#F5B453] hover:text-white hover:border-[#F5B453] transition-all duration-300 rounded-xl inline-flex items-center gap-2 text-lg w-full sm:w-auto justify-center"
              >
                Are you a merchant?
              </motion.button>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}