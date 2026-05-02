import { useState } from "react";
import { motion } from "motion/react";
import { Send, Mail, MapPin, MessageCircle, ArrowRight, Check } from "lucide-react";

interface ContactPageProps {
  onNavigate: (page: string) => void;
}

export function ContactPage({ onNavigate }: ContactPageProps) {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    company: "",
    role: "",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="min-h-screen bg-white py-24 px-6 lg:px-8">
        <div className="max-w-3xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6 }}
          >
            {/* Success icon */}
            <div className="w-20 h-20 rounded-full bg-gradient-to-br from-[#2CBFAE] to-[#24a89a] flex items-center justify-center mx-auto mb-8 shadow-xl">
              <Check size={40} className="text-white" strokeWidth={3} />
            </div>

            <h1 className="text-5xl lg:text-6xl tracking-tight text-[#1a1a1a] mb-6">
              Message received
            </h1>

            <p className="text-xl text-gray-600 mb-12 max-w-2xl mx-auto">
              Thank you for reaching out. We'll get back to you within 24 hours.
            </p>

            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => onNavigate("home")}
              className="px-10 py-5 bg-[#1a1a1a] text-white hover:bg-[#2CBFAE] transition-all duration-300 rounded-xl inline-flex items-center gap-2 shadow-xl text-lg"
            >
              Back to home
              <ArrowRight size={22} />
            </motion.button>
          </motion.div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="py-24 px-6 lg:px-8 border-b border-gray-100">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center max-w-3xl mx-auto"
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#2CBFAE]/10 text-[#2CBFAE] mb-8">
              <MessageCircle size={16} />
              <span className="text-sm">Get in touch</span>
            </div>

            <h1 className="text-5xl lg:text-7xl tracking-tight text-[#1a1a1a] mb-6">
              Let's talk about your loyalty strategy
            </h1>

            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Whether you're a merchant looking to join or have questions about MOUN, we're here to help.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Contact Information Cards */}
      <section className="py-24 px-6 lg:px-8 bg-[#FAFAFA]">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-3 gap-8 mb-16">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="bg-white p-8 rounded-2xl border border-gray-100"
            >
              <div className="w-12 h-12 rounded-full bg-[#2CBFAE]/10 flex items-center justify-center mb-6">
                <Mail className="text-[#2CBFAE]" size={24} />
              </div>
              <h3 className="text-xl text-[#1a1a1a] mb-2">Email us</h3>
              <p className="text-gray-600 mb-4">
                For general inquiries and support
              </p>
              <a
                href="mailto:hello@moun.world"
                className="text-[#2CBFAE] hover:underline inline-flex items-center gap-2"
              >
                hello@moun.world
                <ArrowRight size={16} />
              </a>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="bg-white p-8 rounded-2xl border border-gray-100"
            >
              <div className="w-12 h-12 rounded-full bg-[#F5B453]/10 flex items-center justify-center mb-6">
                <MessageCircle className="text-[#F5B453]" size={24} />
              </div>
              <h3 className="text-xl text-[#1a1a1a] mb-2">Merchant support</h3>
              <p className="text-gray-600 mb-4">
                Questions about joining MOUN?
              </p>
              <a
                href="mailto:merchants@moun.world"
                className="text-[#2CBFAE] hover:underline inline-flex items-center gap-2"
              >
                merchants@moun.world
                <ArrowRight size={16} />
              </a>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="bg-white p-8 rounded-2xl border border-gray-100"
            >
              <div className="w-12 h-12 rounded-full bg-[#2CBFAE]/10 flex items-center justify-center mb-6">
                <MapPin className="text-[#2CBFAE]" size={24} />
              </div>
              <h3 className="text-xl text-[#1a1a1a] mb-2">Visit us</h3>
              <p className="text-gray-600 mb-4">
                Based in Europe, serving globally
              </p>
              <p className="text-gray-500">
                Bucharest, Romania
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Contact Form */}
      <section className="py-24 px-6 lg:px-8">
        <div className="max-w-3xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12"
          >
            <h2 className="text-4xl lg:text-5xl tracking-tight text-[#1a1a1a] mb-4">
              Send us a message
            </h2>
            <p className="text-lg text-gray-600">
              Fill out the form below and we'll get back to you shortly.
            </p>
          </motion.div>

          <motion.form
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            onSubmit={handleSubmit}
            className="bg-white border border-gray-100 rounded-2xl p-8 lg:p-12 space-y-6"
          >
            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <label htmlFor="name" className="block text-sm text-gray-700 mb-2">
                  Name *
                </label>
                <input
                  type="text"
                  id="name"
                  required
                  placeholder="Your name"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#2CBFAE] focus:border-transparent transition-all"
                />
              </div>

              <div>
                <label htmlFor="email" className="block text-sm text-gray-700 mb-2">
                  Email *
                </label>
                <input
                  type="email"
                  id="email"
                  required
                  placeholder="your@email.com"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#2CBFAE] focus:border-transparent transition-all"
                />
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <label htmlFor="company" className="block text-sm text-gray-700 mb-2">
                  Company
                </label>
                <input
                  type="text"
                  id="company"
                  placeholder="Your company name"
                  value={formData.company}
                  onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                  className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#2CBFAE] focus:border-transparent transition-all"
                />
              </div>

              <div>
                <label htmlFor="role" className="block text-sm text-gray-700 mb-2">
                  I am a
                </label>
                <select
                  id="role"
                  value={formData.role}
                  onChange={(e) => setFormData({ ...formData, role: e.target.value })}
                  className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#2CBFAE] focus:border-transparent transition-all"
                >
                  <option value="">Select your role</option>
                  <option value="merchant">Merchant / Shop Owner</option>
                  <option value="consumer">Consumer</option>
                  <option value="partner">Potential Partner</option>
                  <option value="investor">Investor</option>
                  <option value="press">Press / Media</option>
                  <option value="other">Other</option>
                </select>
              </div>
            </div>

            <div>
              <label htmlFor="message" className="block text-sm text-gray-700 mb-2">
                Message *
              </label>
              <textarea
                id="message"
                required
                rows={6}
                placeholder="Tell us how we can help..."
                value={formData.message}
                onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#2CBFAE] focus:border-transparent transition-all resize-none"
              />
            </div>

            <div className="pt-4">
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                type="submit"
                className="w-full px-10 py-5 bg-[#1a1a1a] text-white hover:bg-[#2CBFAE] transition-all duration-300 rounded-xl inline-flex items-center justify-center gap-2 shadow-xl text-lg"
              >
                Send message
                <Send size={20} />
              </motion.button>
            </div>

            <p className="text-sm text-gray-500 text-center">
              We typically respond within 24 hours during business days.
            </p>
          </motion.form>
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
            <h2 className="text-4xl lg:text-5xl tracking-tight text-[#1a1a1a] mb-4">
              Quick answers
            </h2>
            <p className="text-lg text-gray-600">
              Common questions we receive
            </p>
          </motion.div>

          <div className="space-y-4">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="bg-white p-6 rounded-2xl border border-gray-100"
            >
              <h3 className="text-lg text-[#1a1a1a] mb-2">How do I join MOUN as a merchant?</h3>
              <p className="text-gray-600">
                Click on{" "}
                <button
                  onClick={() => onNavigate("join-program")}
                  className="text-[#2CBFAE] hover:underline"
                >
                  Join Program
                </button>{" "}
                and fill out the simple onboarding form. You'll be set up within minutes and can start offering cross-loyalty rewards right away.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="bg-white p-6 rounded-2xl border border-gray-100"
            >
              <h3 className="text-lg text-[#1a1a1a] mb-2">What does it cost to join?</h3>
              <p className="text-gray-600">
                We offer a free Starter plan to get you started. Check our{" "}
                <button
                  onClick={() => onNavigate("pricing")}
                  className="text-[#2CBFAE] hover:underline"
                >
                  pricing page
                </button>{" "}
                for more details on Growth and Scale plans.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="bg-white p-6 rounded-2xl border border-gray-100"
            >
              <h3 className="text-lg text-[#1a1a1a] mb-2">How do consumers use MOUN?</h3>
              <p className="text-gray-600">
                Consumers simply scan QR codes at participating merchants to earn rewards that work across the entire MOUN network. No app download required for basic participation.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="bg-white p-6 rounded-2xl border border-gray-100"
            >
              <h3 className="text-lg text-[#1a1a1a] mb-2">Can I integrate MOUN with my existing POS?</h3>
              <p className="text-gray-600">
                Yes! We support integration with major POS systems. You can also start with our simple QR code solution and add POS integration later.
              </p>
            </motion.div>
          </div>
        </div>
      </section>
    </div>
  );
}
