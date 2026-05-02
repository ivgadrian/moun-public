import { motion } from "motion/react";

interface FooterProps {
  onNavigate: (page: string) => void;
}

export function Footer({ onNavigate }: FooterProps) {
  const links = [
    { label: "Merchants", page: "merchants" },
    { label: "Consumers", page: "consumers" },
    { label: "Pricing", page: "pricing" },
    { label: "Privacy & Security", page: "home" },
    { label: "Contact", page: "contact" },
  ];

  return (
    <footer className="bg-white border-t border-gray-100">
      <div className="max-w-7xl mx-auto px-6 lg:px-8 py-16">
        <div className="flex flex-col items-center gap-8">
          {/* Logo */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-2xl tracking-tight text-[#1a1a1a]"
          >
            MOUN
          </motion.div>

          {/* Tagline */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-center text-gray-600 max-w-2xl"
          >
            Your Copilot for Growth. Elevate Your Business.
          </motion.p>

          {/* Links */}
          <motion.nav
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="flex flex-wrap justify-center gap-x-8 gap-y-4"
          >
            {links.map((link) => (
              <motion.button
                key={link.label}
                whileHover={{ y: -2 }}
                onClick={() => onNavigate(link.page)}
                className="text-gray-500 hover:text-[#2CBFAE] transition-colors"
              >
                {link.label}
              </motion.button>
            ))}
          </motion.nav>

          {/* Copyright */}
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="text-sm text-gray-400 mt-8"
          >
            © {new Date().getFullYear()} MOUN.WORLD. All rights reserved.
          </motion.div>
        </div>
      </div>
    </footer>
  );
}