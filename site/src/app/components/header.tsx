import { useState } from "react";
import { Menu, X } from "lucide-react";
import { motion } from "motion/react";

interface HeaderProps {
  currentPage: string;
  onNavigate: (page: string) => void;
}

export function Header({ currentPage, onNavigate }: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navItems = [
    { label: "Home", page: "home" },
    { label: "For Merchants", page: "merchants" },
    { label: "For Consumers", page: "consumers" },
    { label: "Pricing", page: "pricing" },
    { label: "Partner Network", page: "partner-network" },
  ];

  return (
    <motion.header
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6 }}
      className="fixed top-0 left-0 right-0 z-50 bg-white/80 backdrop-blur-lg border-b border-gray-100 shadow-sm"
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => onNavigate("home")}
            className="text-2xl tracking-tight text-[#1a1a1a] hover:text-[#2CBFAE] transition-colors"
          >
            MOUN
          </motion.button>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-8">
            {navItems.map((item) => (
              <motion.button
                key={item.page}
                whileHover={{ y: -2 }}
                onClick={() => onNavigate(item.page)}
                className={`transition-colors relative ${
                  currentPage === item.page
                    ? "text-[#1a1a1a]"
                    : "text-gray-500 hover:text-[#1a1a1a]"
                }`}
              >
                {item.label}
                {currentPage === item.page && (
                  <motion.div
                    layoutId="activeTab"
                    className="absolute -bottom-[21px] left-0 right-0 h-0.5 bg-[#2CBFAE]"
                  />
                )}
              </motion.button>
            ))}
          </nav>

          {/* Desktop CTA */}
          <div className="hidden md:block">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => onNavigate("join-program")}
              className="px-6 py-2 bg-[#1a1a1a] text-white hover:bg-[#1B2E51] transition-all duration-300 rounded-lg shadow-sm"
            >
              Join the program
            </motion.button>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-2 text-gray-600 hover:text-[#1a1a1a]"
          >
            {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <motion.div
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: "auto" }}
          exit={{ opacity: 0, height: 0 }}
          className="md:hidden border-t border-gray-100 bg-white"
        >
          <nav className="flex flex-col px-6 py-4 gap-4">
            {navItems.map((item) => (
              <button
                key={item.page}
                onClick={() => {
                  onNavigate(item.page);
                  setMobileMenuOpen(false);
                }}
                className={`text-left py-2 transition-colors ${
                  currentPage === item.page
                    ? "text-[#1a1a1a]"
                    : "text-gray-500"
                }`}
              >
                {item.label}
              </button>
            ))}
            <button
              onClick={() => {
                onNavigate("join-program");
                setMobileMenuOpen(false);
              }}
              className="mt-2 px-6 py-2 bg-[#1a1a1a] text-white rounded-lg hover:bg-[#1B2E51] transition-colors"
            >
              Join the program
            </button>
          </nav>
        </motion.div>
      )}
    </motion.header>
  );
}