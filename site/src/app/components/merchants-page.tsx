import { ArrowRight, Check, BarChart3, QrCode, Smartphone, TrendingUp, Zap, Users, ShoppingBag, Shield, Network, Eye, Sparkles, Target, Instagram, Share2 } from "lucide-react";
import { MerchantDashboardMockup } from "./merchant-dashboard-mockup";
import { motion } from "motion/react";

interface MerchantsPageProps {
  onNavigate: (page: string) => void;
}

export function MerchantsPage({ onNavigate }: MerchantsPageProps) {
  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section - Bold & Centered */}
      <section className="pt-40 pb-32 px-6 lg:px-8 bg-gradient-to-b from-[#FAFAFA] to-white relative overflow-hidden">
        {/* Subtle background pattern */}
        <div className="absolute inset-0 opacity-[0.03]">
          <div className="absolute top-20 right-10 w-96 h-96 rounded-full bg-[#F5B453] blur-3xl" />
        </div>

        <div className="max-w-6xl mx-auto text-center relative z-10">
          {/* Badge */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white border border-gray-200 shadow-sm mb-8"
          >
            <ShoppingBag className="text-[#F5B453]" size={16} />
            <span className="text-sm text-gray-700">For Merchants</span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-6xl lg:text-8xl tracking-tight text-[#1a1a1a] mb-8 leading-[1.05]"
          >
            Your business.
            <br />
            <span className="bg-gradient-to-r from-[#F5B453] to-[#2CBFAE] bg-clip-text text-transparent">
              Finally understood.
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-2xl text-gray-600 mb-12 max-w-3xl mx-auto leading-relaxed"
          >
            An intelligent copilot that monitors your customers, evaluates market trends and helps you grow. Running quietly in the background.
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
              onClick={() => onNavigate("join-program")}
              className="px-10 py-5 bg-black text-white hover:bg-[#1B2E51] hover:text-white transition-all duration-300 rounded-xl inline-flex items-center gap-2 shadow-xl text-lg w-full sm:w-auto justify-center"
            >
              Join the program
              <ArrowRight size={22} />
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => onNavigate("consumers")}
              className="px-10 py-5 bg-white text-[#1a1a1a] hover:bg-[#2CBFAE] hover:text-white transition-all duration-300 rounded-xl inline-flex items-center gap-2 shadow-xl text-lg w-full sm:w-auto justify-center"
            >
              Are you a consumer?
            </motion.button>
          </motion.div>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="text-sm text-gray-500"
          >
            Free setup. No hidden fees. Cancel anytime.
          </motion.p>
        </div>
      </section>

      {/* Stats Bar */}
      <section className="py-16 px-6 lg:px-8 bg-white border-y border-gray-100">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-4 gap-8 text-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
            >
              <div className="text-4xl mb-2 bg-gradient-to-r from-[#F5B453] to-[#2CBFAE] bg-clip-text text-transparent">
                15 min
              </div>
              <div className="text-sm text-gray-600">Setup time</div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.1 }}
            >
              <div className="text-4xl mb-2 bg-gradient-to-r from-[#F5B453] to-[#2CBFAE] bg-clip-text text-transparent">
                +47%
              </div>
              <div className="text-sm text-gray-600">Avg. repeat visits</div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.2 }}
            >
              <div className="text-4xl mb-2 bg-gradient-to-r from-[#F5B453] to-[#2CBFAE] bg-clip-text text-transparent">
                +2x
              </div>
              <div className="text-sm text-gray-600">Marketing RoI</div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.3 }}
            >
              <div className="text-4xl mb-2 bg-gradient-to-r from-[#F5B453] to-[#2CBFAE] bg-clip-text text-transparent">
                €0
              </div>
              <div className="text-sm text-gray-600">Setup cost</div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Dashboard Preview */}
      <section className="py-24 px-6 lg:px-8 bg-[#FAFAFA]">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="text-5xl lg:text-6xl tracking-tight text-[#1a1a1a] mb-6">
              See your business more clearly
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Real-time insights that turn data into decisions. See who your customers are, when they visit and what drives repeat transactions.
            </p>
          </motion.div>

          <MerchantDashboardMockup />
        </div>
      </section>

      {/* Campaign Performance - Real Metrics Section */}
      <section className="py-24 px-6 lg:px-8 bg-white">
        <div className="max-w-4xl mx-auto">
          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="text-5xl lg:text-6xl tracking-tight text-[#1a1a1a] mb-6">
              And stop paying for views
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto leading-relaxed">
              MOUN bridges the gap between digital noise and physical sales by tracking real-world visits, not just clicks.
            </p>
          </motion.div>

          {/* Three Channels */}
          <div className="grid md:grid-cols-3 gap-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="text-center"
            >
              <div className="w-12 h-12 rounded-xl bg-[#2CBFAE]/10 flex items-center justify-center mx-auto mb-4">
                <Instagram className="text-[#2CBFAE]" size={20} />
              </div>
              <h4 className="text-lg text-[#1a1a1a] mb-2">Social Media</h4>
              <p className="text-sm text-gray-600 leading-relaxed">
                Prove which campaign actually walked a customer through your door.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="text-center"
            >
              <div className="w-12 h-12 rounded-xl bg-[#F5B453]/10 flex items-center justify-center mx-auto mb-4">
                <Share2 className="text-[#F5B453]" size={20} />
              </div>
              <h4 className="text-lg text-[#1a1a1a] mb-2">Affiliates</h4>
              <p className="text-sm text-gray-600 leading-relaxed">
                Reward the partners who drive revenue, not just followers.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="text-center"
            >
              <div className="w-12 h-12 rounded-xl bg-[#2CBFAE]/10 flex items-center justify-center mx-auto mb-4">
                <Target className="text-[#2CBFAE]" size={20} />
              </div>
              <h4 className="text-lg text-[#1a1a1a] mb-2">Campaigns</h4>
              <p className="text-sm text-gray-600 leading-relaxed">
                See the exact ROI of every offer, so you only double down on what works.
              </p>
            </motion.div>
          </div>

          {/* Bottom statement */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="mt-16 text-center"
          >
            <p className="text-gray-600 leading-relaxed">
              You can finally start counting customers.
            </p>
          </motion.div>
        </div>
      </section>
      
      {/* Why Merchants Choose MOUN */}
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
              Three dimensions. One platform.
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              MOUN copilot focuses on what matters: understanding customers, tracking the market and driving sustainable growth.
            </p>
          </motion.div>

          {/* Three Key Dimensions */}
          <div className="grid md:grid-cols-3 gap-8 mb-20">
            {/* Monitor */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="bg-gradient-to-br from-[#2CBFAE]/5 to-white rounded-3xl p-8 border border-[#2CBFAE]/20 hover:border-[#2CBFAE]/40 transition-all hover:shadow-lg"
            >
              <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-[#2CBFAE] to-[#24a89a] flex items-center justify-center mb-6 shadow-md">
                <Eye className="text-white" size={24} />
              </div>
              <h3 className="text-2xl text-[#1a1a1a] mb-4">Monitor</h3>
              <p className="text-gray-600 leading-relaxed mb-6">
                Real-time insights into who's walking through your door and how customer behavior evolves—from visit frequency to preferred hours.
              </p>
              {/* <div className="space-y-2 text-sm text-gray-500">
                <div className="flex items-start gap-2">
                  <div className="w-1.5 h-1.5 rounded-full bg-[#2CBFAE] mt-1.5 flex-shrink-0"></div>
                  <span>Track customer visit patterns</span>
                </div>
                <div className="flex items-start gap-2">
                  <div className="w-1.5 h-1.5 rounded-full bg-[#2CBFAE] mt-1.5 flex-shrink-0"></div>
                  <span>Identify returning vs. new customers</span>
                </div>
                <div className="flex items-start gap-2">
                  <div className="w-1.5 h-1.5 rounded-full bg-[#2CBFAE] mt-1.5 flex-shrink-0"></div>
                  <span>Understand peak hours and trends</span>
                </div>
              </div>*/}
            </motion.div>

            {/* Evaluate */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="bg-gradient-to-br from-[#F5B453]/5 to-white rounded-3xl p-8 border border-[#F5B453]/20 hover:border-[#F5B453]/40 transition-all hover:shadow-lg"
            >
              <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-[#F5B453] to-[#e6a03f] flex items-center justify-center mb-6 shadow-md">
                <BarChart3 className="text-white" size={24} />
              </div>
              <h3 className="text-2xl text-[#1a1a1a] mb-4">Evaluate</h3>
              <p className="text-gray-600 leading-relaxed mb-6">
                See how your business evolves over time, plus a comparative view of the market. Understand if it's just you or a market trend.
              </p>
              {/* <div className="space-y-2 text-sm text-gray-500">
                <div className="flex items-start gap-2">
                  <div className="w-1.5 h-1.5 rounded-full bg-[#F5B453] mt-1.5 flex-shrink-0"></div>
                  <span>Compare against similar businesses</span>
                </div>
                <div className="flex items-start gap-2">
                  <div className="w-1.5 h-1.5 rounded-full bg-[#F5B453] mt-1.5 flex-shrink-0"></div>
                  <span>Track performance over time</span>
                </div>
                <div className="flex items-start gap-2">
                  <div className="w-1.5 h-1.5 rounded-full bg-[#F5B453] mt-1.5 flex-shrink-0"></div>
                  <span>Spot market shifts early</span>
                </div>
              </div>*/}
            </motion.div>

            {/* Grow */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="bg-gradient-to-br from-[#2CBFAE]/5 to-white rounded-3xl p-8 border border-[#2CBFAE]/20 hover:border-[#2CBFAE]/40 transition-all hover:shadow-lg"
            >
              <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-[#2CBFAE] to-[#24a89a] flex items-center justify-center mb-6 shadow-md">
                <TrendingUp className="text-white" size={24} />
              </div>
              <h3 className="text-2xl text-[#1a1a1a] mb-4">Grow</h3>
              <p className="text-gray-600 leading-relaxed mb-6">
                Target the 20% of customers generating most of your revenue with loyalty-driven campaigns. See exactly how much each campaign earns.
              </p>
              {/* <div className="space-y-2 text-sm text-gray-500">
                <div className="flex items-start gap-2">
                  <div className="w-1.5 h-1.5 rounded-full bg-[#2CBFAE] mt-1.5 flex-shrink-0"></div>
                  <span>Launch targeted campaigns</span>
                </div>
                <div className="flex items-start gap-2">
                  <div className="w-1.5 h-1.5 rounded-full bg-[#2CBFAE] mt-1.5 flex-shrink-0"></div>
                  <span>Track campaign revenue impact</span>
                </div>
                <div className="flex items-start gap-2">
                  <div className="w-1.5 h-1.5 rounded-full bg-[#2CBFAE] mt-1.5 flex-shrink-0"></div>
                  <span>Attract high-value customers</span>
                </div>
              </div>*/}
            </motion.div>
          </div>

          {/* Quote/Story Section */}
          {/*<motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="bg-gradient-to-br from-[#FAFAFA] to-white rounded-3xl p-10 lg:p-16 border border-gray-100"
          >
            <div className="max-w-4xl mx-auto">
              <div className="text-4xl text-[#2CBFAE] mb-6">"</div>
              <p className="text-xl lg:text-2xl text-gray-700 leading-relaxed mb-8">
                What if you knew that the guy ordering a latte is called Mihai and that today isn't his first visit, but actually his first time back after nine months away?
              </p>
              <p className="text-lg text-gray-600 leading-relaxed mb-8">
                Instead of just recognizing faces, you would know each customer's story. Instead of guessing why sales dropped in March, you would know if it's just you or a broader market trend.
              </p>
              <div className="border-t border-gray-200 pt-6">
                <p className="text-sm text-gray-500">
                  We are not making your life harder at the counter. In the first phase, you only need to enter the total on the receipt. Once we integrate with your POS, it becomes completely zero-touch.
                </p>
              </div>
            </div>
          </motion.div>*/}
        </div>
      </section>

      

      {/* Additional Features */}
      <section className="py-24 px-6 lg:px-8 bg-[#FAFAFA]">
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
              Why merchants choose MOUN
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              More than loyalty. A complete platform for understanding and growing your customer base.
            </p>
          </motion.div>

          {/* Features List */}
          <div className="border-t border-gray-100">
            <div className="grid md:grid-cols-2 lg:grid-cols-3">

              {/* Feature 1: Zero Friction */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.2 }}
                className="flex flex-col gap-5 py-10 pr-8 border-t border-gray-100"
              >
                <Zap className="text-[#F5B453]" size={24} strokeWidth={1.5} />
                <div className="flex flex-col gap-3">
                  <h3 className="text-lg text-[#1a1a1a]">Zero Friction</h3>
                  <p className="text-sm text-gray-600 leading-relaxed">
                    QR code at checkout. Works with or without API integration. No training required.
                  </p>
                </div>
              </motion.div>
              
              {/* Feature 2: AI Insights */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.3 }}
                className="flex flex-col gap-5 py-10 pr-8 border-t border-gray-100"
              >
                <BarChart3 className="text-[#2CBFAE]" size={24} strokeWidth={1.5} />
                <div className="flex flex-col gap-3">
                  <h3 className="text-lg text-[#1a1a1a]">AI Insights</h3>
                  <p className="text-sm text-gray-600 leading-relaxed">
                    Real-time AI analytics on customer behavior, visit frequency and cross-merchant patterns.
                  </p>
                </div>
              </motion.div>
              
              {/* Feature 3: Know Your Customers */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5 }}
                className="flex flex-col gap-5 py-10 pr-8 border-t border-gray-100"
              >
                <Eye className="text-[#F5B453]" size={24} strokeWidth={1.5} />
                <div className="flex flex-col gap-3">
                  <h3 className="text-lg text-[#1a1a1a]">Know Your Customers</h3>
                  <p className="text-sm text-gray-600 leading-relaxed">
                    See visit patterns, preferences and behavior. Understand who's coming back and why.
                  </p>
                </div>
              </motion.div>
              
              {/* Feature 4: Campaign Management */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.5 }}
                className="flex flex-col gap-5 py-10 pr-8 border-t border-gray-100"
              >
                <Sparkles className="text-[#2CBFAE]" size={24} strokeWidth={1.5} />
                <div className="flex flex-col gap-3">
                  <h3 className="text-lg text-[#1a1a1a]">Campaign Management</h3>
                  <p className="text-sm text-gray-600 leading-relaxed">
                    Create targeted offers and campaigns. Track performance and optimize for better results.
                  </p>
                </div>
              </motion.div>
              
              {/* Feature 5: Grow Repeat Business */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.4 }}
                className="flex flex-col gap-5 py-10 pr-8 border-t border-gray-100"
              >
                <TrendingUp className="text-[#F5B453]" size={24} strokeWidth={1.5} />
                <div className="flex flex-col gap-3">
                  <h3 className="text-lg text-[#1a1a1a]">Grow Repeat Business</h3>
                  <p className="text-sm text-gray-600 leading-relaxed">
                    Customers return because they want to, not because they have to.
                  </p>
                </div>
              </motion.div>

              {/* Feature 6: Network Effect */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.1 }}
                className="flex flex-col gap-5 py-10 pr-8 border-t border-gray-100"
              >
                <Network className="text-[#2CBFAE]" size={24} strokeWidth={1.5} />
                <div className="flex flex-col gap-3">
                  <h3 className="text-lg text-[#1a1a1a]">Network Effect</h3>
                  <p className="text-sm text-gray-600 leading-relaxed">
                    Benefit from customers earned by other merchants. Growth compounds across the network.
                  </p>
                </div>
              </motion.div>
              
            </div>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-24 px-6 lg:px-8 bg-gradient-to-br from-[#FAFAFA] via-white to-[#FAFAFA]">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-20"
          >
            <h2 className="text-5xl lg:text-6xl tracking-tight text-[#1a1a1a] mb-6">
              Get started in minutes
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Simple setup. Powerful insights. No technical expertise required.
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
              <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-[#F5B453] to-[#e6a03f] flex items-center justify-center text-white text-2xl mb-6 shadow-lg">
                1
              </div>
              <h3 className="text-2xl text-[#1a1a1a] mb-3">Sign up</h3>
              <p className="text-gray-600 leading-relaxed mb-6">
                Create your merchant account in under 5 minutes. Basic info, that's it.
              </p>
              <div className="flex items-center gap-2 text-sm text-gray-500">
                <QrCode size={16} />
                <span>Get your unique QR code instantly</span>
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
              <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-[#2CBFAE] to-[#24a89a] flex items-center justify-center text-white text-2xl mb-6 shadow-lg">
                2
              </div>
              <h3 className="text-2xl text-[#1a1a1a] mb-3">Display</h3>
              <p className="text-gray-600 leading-relaxed mb-6">
                Print your QR code and place it at checkout. Customers scan after purchase.
              </p>
              <div className="flex items-center gap-2 text-sm text-gray-500">
                <Smartphone size={16} />
                <span>Works with any smartphone</span>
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
              <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-[#F5B453] to-[#e6a03f] flex items-center justify-center text-white text-2xl mb-6 shadow-lg">
                3
              </div>
              <h3 className="text-2xl text-[#1a1a1a] mb-3">Grow</h3>
              <p className="text-gray-600 leading-relaxed mb-6">
                Watch your dashboard fill with insights. See patterns. Design campaigns.
              </p>
              <div className="flex items-center gap-2 text-sm text-gray-500">
                <BarChart3 size={16} />
                <span>Real-time analytics updated live</span>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Pricing Cards */}
      <section className="py-10 px-6 lg:px-8 bg-white">
        <div className="max-w-7xl mx-auto">
          {/* Merchant Pricing */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl lg:text-5xl tracking-tight text-[#1a1a1a] mb-4">
              Curious to see how it works?
            </h2>
            <p className="text-lg text-gray-600">
              Choose the plan that fits your business needs
            </p>
          </motion.div>

          <div className="grid lg:grid-cols-3 gap-8 max-w-6xl mx-auto mb-32">
            {/* Start Plan */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="bg-white rounded-3xl p-8 lg:p-10 border-2 border-gray-200 hover:border-[#2CBFAE] transition-all hover:shadow-xl"
            >
              <div className="mb-6">
                <h3 className="text-lg text-[#1a1a1a] mb-2">Start</h3>
                <p className="text-xs text-gray-600">Perfect for getting started</p>
              </div>

              <div className="mb-8">
                <div className="text-3xl text-[#1a1a1a] mb-2">
                  Free
                </div>
                <p className="text-xs text-gray-500">No credit card required.</p>
              </div>

              <ul className="space-y-4 mb-8">
                <li className="flex items-start gap-3">
                  <div className="w-6 h-6 rounded-full bg-[#E8F7F5] flex items-center justify-center flex-shrink-0 mt-0.5">
                    <Check className="text-[#2CBFAE]" size={16} />
                  </div>
                  <span className="text-xs text-gray-700">Up to 100 consumers</span>
                </li>
                <li className="flex items-start gap-3">
                  <div className="w-6 h-6 rounded-full bg-[#E8F7F5] flex items-center justify-center flex-shrink-0 mt-0.5">
                    <Check className="text-[#2CBFAE]" size={16} />
                  </div>
                  <span className="text-xs text-gray-700">Static QR code at checkout</span>
                </li>
                <li className="flex items-start gap-3">
                  <div className="w-6 h-6 rounded-full bg-[#E8F7F5] flex items-center justify-center flex-shrink-0 mt-0.5">
                    <Check className="text-[#2CBFAE]" size={16} />
                  </div>
                  <span className="text-xs text-gray-700">Daily transaction insights</span>
                </li>
                <li className="flex items-start gap-3">
                  <div className="w-6 h-6 rounded-full bg-[#E8F7F5] flex items-center justify-center flex-shrink-0 mt-0.5">
                    <Check className="text-[#2CBFAE]" size={16} />
                  </div>
                  <span className="text-xs text-gray-700">Access to MOUN network</span>
                </li>
                <li className="flex items-start gap-3">
                  <div className="w-6 h-6 rounded-full bg-[#E8F7F5] flex items-center justify-center flex-shrink-0 mt-0.5">
                    <Check className="text-[#2CBFAE]" size={16} />
                  </div>
                  <span className="text-xs text-gray-700">Email support</span>
                </li>
              </ul>

              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => onNavigate("join-program")}
                className="w-full px-8 py-4 bg-white text-[#1a1a1a] border-2 border-gray-300 hover:border-[#2CBFAE] hover:bg-[#E8F7F5] transition-all duration-300 rounded-xl inline-flex items-center justify-center gap-2"
              >
                Try it now
                <ArrowRight size={20} />
              </motion.button>
            </motion.div>

            {/* Grow Plan */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="bg-white rounded-3xl p-8 lg:p-10 border-2 border-[#2CBFAE] hover:border-[#F5B453] transition-all hover:shadow-xl relative overflow-hidden"
            >
              {/* Recommended badge */}
              <div className="absolute top-6 right-6 px-3 py-1 bg-[#2CBFAE] text-white text-xs rounded-full">
                Recommended
              </div>

              <div className="mb-6">
                <h3 className="text-lg text-[#1a1a1a] mb-2">Grow</h3>
                <p className="text-xs text-gray-600">Great for growing businesses</p>
              </div>

              <div className="mb-8">
                <div className="text-3xl text-[#1a1a1a] mb-2">
                  €89
                  <span className="text-sm text-gray-500">/month per location</span>
                </div>
                <p className="text-xs text-gray-500">Billed monthly or annually</p>
              </div>

              <div className="mb-4">
                  <span className="text-sm text-gray-700">Everything in Start, plus:</span>
              </div>
              
              <ul className="space-y-4 mb-8">
                <li className="flex items-start gap-3">
                  <div className="w-6 h-6 rounded-full bg-[#E8F7F5] flex items-center justify-center flex-shrink-0 mt-0.5">
                    <Check className="text-[#2CBFAE]" size={16} />
                  </div>
                  <span className="text-xs text-gray-700">Unlimited consumers</span>
                </li>
                <li className="flex items-start gap-3">
                  <div className="w-6 h-6 rounded-full bg-[#E8F7F5] flex items-center justify-center flex-shrink-0 mt-0.5">
                    <Check className="text-[#2CBFAE]" size={16} />
                  </div>
                  <span className="text-xs text-gray-700">Up to 3 locations</span>
                </li>
                <li className="flex items-start gap-3">
                  <div className="w-6 h-6 rounded-full bg-[#E8F7F5] flex items-center justify-center flex-shrink-0 mt-0.5">
                    <Check className="text-[#2CBFAE]" size={16} />
                  </div>
                  <span className="text-xs text-gray-700">Advanced analytics</span>
                </li>
                <li className="flex items-start gap-3">
                  <div className="w-6 h-6 rounded-full bg-[#E8F7F5] flex items-center justify-center flex-shrink-0 mt-0.5">
                    <Check className="text-[#2CBFAE]" size={16} />
                  </div>
                  <span className="text-xs text-gray-700">Campaigns management</span>
                </li>
              </ul>

              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => onNavigate("join-program")}
                className="w-full px-8 py-4 bg-[#2CBFAE] text-white hover:bg-[#24a89a] transition-all duration-300 rounded-xl inline-flex items-center justify-center gap-2 shadow-lg"
              >
                Start with Grow
                <ArrowRight size={20} />
              </motion.button>
            </motion.div>

            {/* Scale Plan */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="bg-gradient-to-br from-[#1a1a1a] to-[#2CBFAE] rounded-3xl p-8 lg:p-10 border-2 border-[#F5B453] relative overflow-hidden hover:shadow-2xl transition-all"
            >
              {/* Popular badge */}
              <div className="absolute top-6 right-6 px-3 py-1 bg-[#F5B453] text-white text-xs rounded-full">
                Most Powerful
              </div>

              <div className="mb-6">
                <h3 className="text-lg text-white mb-2">Scale</h3>
                <p className="text-xs text-gray-400">Advanced control and optimization</p>
              </div>

              <div className="mb-8">
                <div className="text-3xl text-white mb-2">
                  €129
                  <span className="text-sm text-gray-400">/month per location</span>
                </div>
                <p className="text-xs text-gray-400">Cancel anytime. No commitments.</p>
              </div>

              <div className="mb-4">
                  <span className="text-sm text-white">Everything in Grow, plus:</span>
              </div>
              
              <ul className="space-y-4 mb-8">
                <li className="flex items-start gap-3">
                  <div className="w-6 h-6 rounded-full bg-[#F5B453] flex items-center justify-center flex-shrink-0 mt-0.5">
                    <Check className="text-white" size={16} />
                  </div>
                  <span className="text-xs text-gray-300">Unlimited locations</span>
                </li>
                <li className="flex items-start gap-3">
                  <div className="w-6 h-6 rounded-full bg-[#F5B453] flex items-center justify-center flex-shrink-0 mt-0.5">
                    <Check className="text-white" size={16} />
                  </div>
                  <span className="text-xs text-gray-300">AI insights</span>
                </li>
                <li className="flex items-start gap-3">
                  <div className="w-6 h-6 rounded-full bg-[#F5B453] flex items-center justify-center flex-shrink-0 mt-0.5">
                    <Check className="text-white" size={16} />
                  </div>
                  <span className="text-xs text-gray-300">Benchmark dashboard</span>
                </li>
                <li className="flex items-start gap-3">
                  <div className="w-6 h-6 rounded-full bg-[#F5B453] flex items-center justify-center flex-shrink-0 mt-0.5">
                    <Check className="text-white" size={16} />
                  </div>
                  <span className="text-xs text-gray-300">Dedicated account manager</span>
                </li>
              </ul>

              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => onNavigate("join-program")}
                className="w-full px-8 py-4 bg-[#F5B453] text-white hover:bg-[#e6a03f] transition-all duration-300 rounded-xl inline-flex items-center justify-center gap-2 shadow-lg"
              >
                Start with Scale
                <ArrowRight size={20} />
              </motion.button>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-32 px-6 lg:px-8 bg-gradient-to-br from-[#F5B453] via-[#e6a03f] to-[#F5B453] relative overflow-hidden">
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
              Ready to grow your business?
            </h2>
            <p className="text-xl text-white/90 mb-12 max-w-2xl mx-auto">
              Join the MOUN network and start building lasting customer relationships today.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => onNavigate("join-program")}
                className="px-10 py-5 bg-black text-white hover:bg-[#1B2E51] hover:text-white transition-all duration-300 rounded-xl inline-flex items-center gap-2 shadow-xl text-lg w-full sm:w-auto justify-center"
              >
                Join the program
                <ArrowRight size={22} />
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => onNavigate("consumers")}
                className="px-10 py-5 bg-white text-[#1a1a1a] hover:bg-[#2CBFAE] hover:text-white transition-all duration-300 rounded-xl inline-flex items-center gap-2 shadow-xl text-lg w-full sm:w-auto justify-center"
              >
                Are you a consumer?
              </motion.button>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}