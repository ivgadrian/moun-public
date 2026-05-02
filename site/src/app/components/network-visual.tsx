import { motion } from "motion/react";
import { Store, Coffee, ShoppingBag, Utensils, Heart, Sparkles } from "lucide-react";

export function NetworkVisual() {
  const partners = [
    { name: "Coffee Shop", icon: Coffee, color: "#2CBFAE", position: { top: "10%", left: "15%" } },
    { name: "Bakery", icon: Utensils, color: "#F5B453", position: { top: "15%", right: "20%" } },
    { name: "Bookstore", icon: ShoppingBag, color: "#2CBFAE", position: { bottom: "20%", left: "10%" } },
    { name: "Wellness", icon: Heart, color: "#F5B453", position: { bottom: "25%", right: "15%" } },
    { name: "Local Shop", icon: Store, color: "#2CBFAE", position: { top: "50%", left: "5%" } },
  ];

  return (
    <div className="relative w-full h-[500px] flex items-center justify-center">
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-[#E8F7F5] via-white to-[#FEF6E8] rounded-3xl" />

      {/* Central node - Consumer */}
      <motion.div
        initial={{ scale: 0 }}
        whileInView={{ scale: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="relative z-20"
      >
        <div className="relative">
          {/* Pulsing ring */}
          <motion.div
            animate={{ 
              scale: [1, 1.3, 1],
              opacity: [0.5, 0, 0.5]
            }}
            transition={{ 
              duration: 3,
              repeat: Infinity,
              ease: "easeInOut"
            }}
            className="absolute inset-0 -m-8 bg-[#2CBFAE] rounded-full opacity-20"
          />
          
          {/* Central icon */}
          <div className="relative bg-gradient-to-br from-[#1a1a1a] to-[#2a2a2a] w-24 h-24 rounded-full flex items-center justify-center shadow-2xl">
            <Sparkles className="text-white" size={40} />
          </div>
        </div>
      </motion.div>

      {/* Partner nodes */}
      {partners.map((partner, index) => (
        <motion.div
          key={partner.name}
          initial={{ scale: 0, opacity: 0 }}
          whileInView={{ scale: 1, opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.3 + index * 0.1 }}
          className="absolute z-10"
          style={partner.position}
        >
          <motion.div
            animate={{ 
              y: [0, -8, 0]
            }}
            transition={{ 
              duration: 3,
              repeat: Infinity,
              ease: "easeInOut",
              delay: index * 0.4
            }}
            className="relative"
          >
            {/* Connection line */}
            <svg 
              className="absolute top-1/2 left-1/2 w-96 h-96 -z-10 pointer-events-none"
              style={{ transform: 'translate(-50%, -50%)' }}
            >
              <motion.line
                x1="50%"
                y1="50%"
                x2="50%"
                y2="50%"
                stroke={partner.color}
                strokeWidth="2"
                strokeDasharray="4,4"
                className="opacity-30"
                initial={{ pathLength: 0 }}
                whileInView={{ pathLength: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 1, delay: 0.5 + index * 0.1 }}
              />
            </svg>

            {/* Partner card */}
            <div className="bg-white rounded-2xl p-4 shadow-lg border border-gray-100 hover:shadow-xl transition-all">
              <div 
                className="w-14 h-14 rounded-xl flex items-center justify-center mb-2"
                style={{ backgroundColor: partner.color }}
              >
                <partner.icon className="text-white" size={24} />
              </div>
              <p className="text-xs text-gray-600 whitespace-nowrap">{partner.name}</p>
            </div>

            {/* Animated value token */}
            <motion.div
              animate={{ 
                scale: [0, 1, 0],
                opacity: [0, 1, 0]
              }}
              transition={{ 
                duration: 3,
                repeat: Infinity,
                ease: "easeInOut",
                delay: index * 0.6
              }}
              className="absolute -top-2 -right-2 w-6 h-6 rounded-full flex items-center justify-center text-white text-xs"
              style={{ backgroundColor: partner.color }}
            >
              €
            </motion.div>
          </motion.div>
        </motion.div>
      ))}

      {/* Value flow lines (animated) */}
      {partners.map((_, index) => (
        <motion.div
          key={`flow-${index}`}
          className="absolute top-1/2 left-1/2 w-1 h-1 bg-[#2CBFAE] rounded-full"
          initial={{ 
            x: Math.cos((index / partners.length) * Math.PI * 2) * 150,
            y: Math.sin((index / partners.length) * Math.PI * 2) * 150,
            opacity: 0
          }}
          animate={{ 
            x: 0,
            y: 0,
            opacity: [0, 1, 0]
          }}
          transition={{ 
            duration: 2,
            repeat: Infinity,
            ease: "easeInOut",
            delay: index * 0.4
          }}
        />
      ))}
    </div>
  );
}
