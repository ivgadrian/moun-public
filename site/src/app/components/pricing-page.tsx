import { motion } from "motion/react";
import { Check, ArrowRight, DollarSign } from "lucide-react";

interface PricingPageProps {
  onNavigate: (page: string) => void;
}

export function PricingPage({ onNavigate }: PricingPageProps) {
  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="pt-40 pb-32 px-6 lg:px-8 bg-gradient-to-b from-[#FAFAFA] to-white relative overflow-hidden">
        {/* Subtle background pattern */}
        <div className="absolute inset-0 opacity-[0.03]">
          <div className="absolute top-20 right-10 w-96 h-96 rounded-full bg-[#2CBFAE] blur-3xl" />
        </div>

        <div className="max-w-6xl mx-auto text-center relative z-10">
          {/* Badge */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white border border-gray-200 shadow-sm mb-8"
          >
            <DollarSign className="text-[#2CBFAE]" size={16} />
            <span className="text-sm text-gray-700">Pricing</span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-6xl lg:text-8xl tracking-tight text-[#1a1a1a] mb-8 leading-[1.05]"
          >
            Simple, transparent.
            <br />
            <span className="bg-gradient-to-r from-[#2CBFAE] to-[#F5B453] bg-clip-text text-transparent">
              No hidden fees.
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-2xl text-gray-600 mb-12 max-w-3xl mx-auto leading-relaxed"
          >
            Start free and scale at your own pace. Choose the plan that fits your business needs.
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
              onClick={() => onNavigate("merchants")}
              className="px-10 py-5 bg-transparent text-[#1a1a1a] border-2 border-gray-200 hover:bg-[#2CBFAE] hover:text-white hover:border-[#2CBFAE] transition-all duration-300 rounded-xl inline-flex items-center gap-2 text-lg w-full sm:w-auto justify-center"
            >
              For merchants
              <ArrowRight size={22} />
            </motion.button>
          </motion.div>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="text-sm text-gray-500"
          >
            Free setup. No credit card required to start. Cancel anytime.
          </motion.p>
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
              For Merchants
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

          {/* Consumer Pricing Section */}
          <div className="relative">
            {/* Background decoration */}
            <div className="absolute inset-0 bg-gradient-to-br from-[#E8F7F5] to-white rounded-3xl -mx-4 lg:-mx-8" />
            
            <div className="relative py-20">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
                className="text-center mb-12"
              >
                <h2 className="text-4xl lg:text-5xl tracking-tight text-[#1a1a1a] mb-4">
                  For Consumers
                </h2>
                <p className="text-lg text-gray-600">
                  Free. No catches. Just better shopping.
                </p>
              </motion.div>

              <div className="max-w-5xl mx-auto">
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5 }}
                  className="bg-gradient-to-br from-[#2CBFAE] to-[#24a89a] rounded-3xl p-8 lg:p-12 border-2 border-[#2CBFAE] relative overflow-hidden shadow-2xl"
                >
                  {/* Decorative elements */}
                  <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full blur-3xl" />
                  <div className="absolute bottom-0 left-0 w-64 h-64 bg-white/10 rounded-full blur-3xl" />

                  <div className="relative grid lg:grid-cols-2 gap-12 items-center">
                    {/* Left side - Messaging */}
                    <div>
                      <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/20 backdrop-blur-sm border border-white/30 mb-6">
                        <span className="text-sm text-white">100% Free Forever</span>
                      </div>

                      <h3 className="text-4xl lg:text-5xl text-white mb-4">
                        Your wallet.
                        <br />
                        Your data.
                        <br />
                        Your control.
                      </h3>

                      <p className="text-lg text-white/90 mb-8">
                        Track your spending, get personalized offers from your favorite merchants, and keep your privacy intact. No subscriptions, no hidden costs.
                      </p>

                      <motion.button
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                        onClick={() => onNavigate("consumers")}
                        className="px-8 py-4 bg-white text-[#2CBFAE] hover:bg-[#F5B453] hover:text-white transition-all duration-300 rounded-xl inline-flex items-center gap-2 shadow-lg"
                      >
                        Learn more
                        <ArrowRight size={20} />
                      </motion.button>
                    </div>

                    {/* Right side - Features */}
                    <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-8 border border-white/20">
                      <h4 className="text-xl text-white mb-6">What you get</h4>
                      <ul className="space-y-4">
                        <li className="flex items-start gap-3">
                          <div className="w-6 h-6 rounded-full bg-white flex items-center justify-center flex-shrink-0 mt-0.5">
                            <Check className="text-[#2CBFAE]" size={16} />
                          </div>
                          <div>
                            <span className="text-white block">Transaction history</span>
                            <span className="text-white/70 text-sm">See where every penny goes</span>
                          </div>
                        </li>
                        <li className="flex items-start gap-3">
                          <div className="w-6 h-6 rounded-full bg-white flex items-center justify-center flex-shrink-0 mt-0.5">
                            <Check className="text-[#2CBFAE]" size={16} />
                          </div>
                          <div>
                            <span className="text-white block">Personalised offers</span>
                            <span className="text-white/70 text-sm">Deals that actually matter to you</span>
                          </div>
                        </li>
                        <li className="flex items-start gap-3">
                          <div className="w-6 h-6 rounded-full bg-white flex items-center justify-center flex-shrink-0 mt-0.5">
                            <Check className="text-[#2CBFAE]" size={16} />
                          </div>
                          <div>
                            <span className="text-white block">Full opt-in control</span>
                            <span className="text-white/70 text-sm">Choose what you share, always</span>
                          </div>
                        </li>
                        <li className="flex items-start gap-3">
                          <div className="w-6 h-6 rounded-full bg-white flex items-center justify-center flex-shrink-0 mt-0.5">
                            <Check className="text-[#2CBFAE]" size={16} />
                          </div>
                          <div>
                            <span className="text-white block">Personal dashboard</span>
                            <span className="text-white/70 text-sm">All relevant insights in one place</span>
                          </div>
                        </li>
                        <li className="flex items-start gap-3">
                          <div className="w-6 h-6 rounded-full bg-white flex items-center justify-center flex-shrink-0 mt-0.5">
                            <Check className="text-[#2CBFAE]" size={16} />
                          </div>
                          <div>
                            <span className="text-white block">AI Insights</span>
                            <span className="text-white/70 text-sm">AI insights designed to guide you</span>
                          </div>
                        </li>
                      </ul>
                    </div>
                  </div>
                </motion.div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-24 px-6 lg:px-8 bg-[#FAFAFA]">
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="text-5xl lg:text-6xl tracking-tight text-[#1a1a1a] mb-6">
              Frequently asked questions
            </h2>
            <p className="text-xl text-gray-600">
              Everything you need to know about our plans
            </p>
          </motion.div>

          <div className="space-y-6">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="bg-white rounded-2xl p-8 border border-gray-200"
            >
              <h3 className="text-xl text-[#1a1a1a] mb-3">Can I switch plans later?</h3>
              <p className="text-gray-600">
                Yes, you can upgrade or downgrade your plan at any time. Changes will be reflected in your next billing cycle.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="bg-white rounded-2xl p-8 border border-gray-200"
            >
              <h3 className="text-xl text-[#1a1a1a] mb-3">What happens if I exceed my consumer limit on Starter?</h3>
              <p className="text-gray-600">
                We'll notify you when you're approaching the limit. You can upgrade to Growth for unlimited consumers at any time.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="bg-white rounded-2xl p-8 border border-gray-200"
            >
              <h3 className="text-xl text-[#1a1a1a] mb-3">Do you offer annual billing?</h3>
              <p className="text-gray-600">
                Yes, we offer annual billing with a 15% discount. Contact our sales team for more information.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="bg-white rounded-2xl p-8 border border-gray-200"
            >
              <h3 className="text-xl text-[#1a1a1a] mb-3">Is there a setup fee?</h3>
              <p className="text-gray-600">
                No setup fees. Ever. You only pay for the plan you choose, and we'll help you get started at no additional cost.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.4 }}
              className="bg-white rounded-2xl p-8 border border-gray-200"
            >
              <h3 className="text-xl text-[#1a1a1a] mb-3">What payment methods do you accept?</h3>
              <p className="text-gray-600">
                We accept all major credit cards, debit cards, and bank transfers for annual plans.
              </p>
            </motion.div>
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
              Ready to get started?
            </h2>
            <p className="text-xl text-white/90 mb-12 max-w-2xl mx-auto">
              Join thousands of merchants building lasting customer relationships with MOUN.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => onNavigate("join-program")}
                className="px-10 py-5 bg-white text-[#1a1a1a] hover:bg-[#F5B453] hover:text-white transition-all duration-300 rounded-xl inline-flex items-center gap-2 shadow-xl text-lg w-full sm:w-auto justify-center"
              >
                Start free trial
                <ArrowRight size={22} />
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => onNavigate("merchants")}
                className="px-10 py-5 bg-transparent text-white border-2 border-white hover:bg-white hover:text-[#1a1a1a] transition-all duration-300 rounded-xl inline-flex items-center gap-2 text-lg w-full sm:w-auto justify-center"
              >
                Learn more
              </motion.button>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}