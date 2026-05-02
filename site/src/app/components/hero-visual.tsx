import { motion } from "motion/react";
import { QrCode, Sparkles, TrendingUp, Users, Zap } from "lucide-react";

export function HeroVisual() {
  return (
    <div className="relative w-full h-[600px] flex items-center justify-center overflow-hidden">
      {/* Animated gradient background */}
      <div className="absolute inset-0 bg-gradient-to-br from-[#E8F7F5] via-white to-[#FEF6E8] opacity-60" />
      
      {/* Floating orbs for depth */}
      <motion.div
        animate={{ 
          y: [0, -20, 0],
          scale: [1, 1.1, 1],
          opacity: [0.4, 0.6, 0.4]
        }}
        transition={{ 
          duration: 8,
          repeat: Infinity,
          ease: "easeInOut"
        }}
        className="absolute top-20 left-10 w-64 h-64 bg-[#2CBFAE] rounded-full blur-3xl"
      />
      
      <motion.div
        animate={{ 
          y: [0, 20, 0],
          scale: [1, 1.2, 1],
          opacity: [0.3, 0.5, 0.3]
        }}
        transition={{ 
          duration: 10,
          repeat: Infinity,
          ease: "easeInOut",
          delay: 2
        }}
        className="absolute bottom-20 right-10 w-80 h-80 bg-[#F5B453] rounded-full blur-3xl"
      />

      {/* Main content - Phone mockup with network visualization */}
      <div className="relative z-10 w-full max-w-4xl px-8">
        <div className="relative">
          {/* Center phone mockup */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative mx-auto w-80 h-[600px] bg-white rounded-[3rem] shadow-2xl border-8 border-gray-900 overflow-hidden"
          >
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
                animate={{ scale: 1, opacity: 1 }}
                transition={{ duration: 0.6, delay: 0.6 }}
                className="bg-gradient-to-br from-[#2CBFAE] to-[#229b8d] rounded-3xl p-6 mb-6 shadow-lg"
              >
                <p className="text-white/80 text-sm mb-2">Total Balance</p>
                <p className="text-white text-5xl mb-4">€24.50</p>
                <div className="flex items-center gap-2 text-white/90 text-sm">
                  <TrendingUp size={16} />
                  <span>Earned across 5 partners</span>
                </div>
              </motion.div>

              {/* Recent activity */}
              <motion.div
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.6, delay: 0.9 }}
                className="space-y-3"
              >
                <p className="text-sm text-gray-500">Recent activity</p>
                {[
                  { name: "Coffee Shop", amount: "+€2.50", icon: Sparkles, color: "#F5B453" },
                  { name: "Bakery", amount: "+€3.20", icon: Zap, color: "#2CBFAE" },
                ].map((item, i) => (
                  <motion.div
                    key={item.name}
                    initial={{ x: -20, opacity: 0 }}
                    animate={{ x: 0, opacity: 1 }}
                    transition={{ duration: 0.5, delay: 1.1 + i * 0.2 }}
                    className="bg-white rounded-2xl p-4 shadow-sm flex items-center justify-between"
                  >
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-xl flex items-center justify-center" style={{ backgroundColor: item.color }}>
                        <item.icon className="text-white" size={20} />
                      </div>
                      <span className="text-gray-900">{item.name}</span>
                    </div>
                    <span className="text-[#2CBFAE]">{item.amount}</span>
                  </motion.div>
                ))}
              </motion.div>
            </div>

            {/* Notch */}
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-40 h-7 bg-gray-900 rounded-b-3xl" />
          </motion.div>

          {/* Floating connection nodes */}
          {[
            { top: "10%", left: "-10%", delay: 1.5, icon: QrCode, label: "Scan" },
            { top: "30%", right: "-15%", delay: 1.7, icon: Users, label: "Partner" },
            { bottom: "25%", left: "-15%", delay: 1.9, icon: Sparkles, label: "Earn" },
            { bottom: "15%", right: "-10%", delay: 2.1, icon: TrendingUp, label: "Grow" },
          ].map((node, i) => (
            <motion.div
              key={i}
              initial={{ scale: 0, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.5, delay: node.delay }}
              className="absolute"
              style={{ 
                top: node.top, 
                left: node.left, 
                right: node.right, 
                bottom: node.bottom 
              }}
            >
              <motion.div
                animate={{ y: [0, -10, 0] }}
                transition={{ duration: 3, repeat: Infinity, ease: "easeInOut", delay: i * 0.5 }}
                className="relative"
              >
                {/* Connection line to phone */}
                <svg className="absolute top-1/2 left-1/2 w-32 h-32 -z-10 opacity-30" style={{ transform: 'translate(-50%, -50%)' }}>
                  <motion.line
                    x1="50%"
                    y1="50%"
                    x2="150%"
                    y2="50%"
                    stroke="#2CBFAE"
                    strokeWidth="2"
                    strokeDasharray="5,5"
                    initial={{ pathLength: 0 }}
                    animate={{ pathLength: 1 }}
                    transition={{ duration: 1.5, delay: node.delay + 0.5 }}
                  />
                </svg>

                <div className="bg-white rounded-2xl p-4 shadow-xl border border-gray-100">
                  <div className="w-12 h-12 bg-gradient-to-br from-[#2CBFAE] to-[#229b8d] rounded-xl flex items-center justify-center mb-2">
                    <node.icon className="text-white" size={20} />
                  </div>
                  <p className="text-xs text-gray-600">{node.label}</p>
                </div>
              </motion.div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Animated particles */}
      {[...Array(6)].map((_, i) => (
        <motion.div
          key={i}
          className="absolute w-2 h-2 bg-[#2CBFAE] rounded-full"
          initial={{ 
            x: Math.random() * 100 + "%", 
            y: Math.random() * 100 + "%",
            opacity: 0
          }}
          animate={{ 
            y: [null, (Math.random() - 0.5) * 200],
            opacity: [0, 1, 0]
          }}
          transition={{ 
            duration: 3 + Math.random() * 2,
            repeat: Infinity,
            delay: i * 0.5,
            ease: "easeInOut"
          }}
        />
      ))}
    </div>
  );
}
