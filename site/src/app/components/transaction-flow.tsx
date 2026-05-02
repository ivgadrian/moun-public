import { motion } from "motion/react";
import { QrCode, Zap, TrendingUp, ArrowRight } from "lucide-react";

export function TransactionFlow() {
  const steps = [
    {
      icon: QrCode,
      title: "Scan",
      description: "Customer checks in",
      color: "#2CBFAE",
      delay: 0.2,
    },
    {
      icon: Zap,
      title: "Earn",
      description: "Value credited",
      color: "#F5B453",
      delay: 0.5,
    },
    {
      icon: TrendingUp,
      title: "Insight",
      description: "Pattern detected",
      color: "#2CBFAE",
      delay: 0.8,
    },
  ];

  return (
    <div className="relative w-full py-16 px-8 bg-gradient-to-br from-white to-gray-50 rounded-3xl overflow-hidden">
      {/* Background pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0" style={{
          backgroundImage: `radial-gradient(circle at 2px 2px, #2CBFAE 1px, transparent 0)`,
          backgroundSize: '40px 40px'
        }} />
      </div>

      <div className="relative flex items-center justify-center gap-8 md:gap-16">
        {steps.map((step, index) => (
          <div key={step.title} className="flex items-center gap-8 md:gap-16">
            {/* Step card */}
            <motion.div
              initial={{ y: 30, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: step.delay }}
              className="relative"
            >
              {/* Floating animation */}
              <motion.div
                animate={{ y: [0, -8, 0] }}
                transition={{ 
                  duration: 3,
                  repeat: Infinity,
                  ease: "easeInOut",
                  delay: index * 0.5
                }}
              >
                <div className="bg-white rounded-3xl p-6 shadow-xl border border-gray-100 hover:shadow-2xl transition-all">
                  {/* Icon */}
                  <div 
                    className="w-16 h-16 rounded-2xl flex items-center justify-center mb-4 shadow-lg"
                    style={{ 
                      backgroundColor: step.color,
                      boxShadow: `0 8px 24px ${step.color}40`
                    }}
                  >
                    <step.icon className="text-white" size={28} />
                  </div>

                  {/* Text */}
                  <h4 className="text-xl text-[#1a1a1a] mb-1">{step.title}</h4>
                  <p className="text-sm text-gray-500">{step.description}</p>
                </div>

                {/* Glow effect */}
                <motion.div
                  animate={{ 
                    scale: [1, 1.2, 1],
                    opacity: [0.3, 0.5, 0.3]
                  }}
                  transition={{ 
                    duration: 3,
                    repeat: Infinity,
                    ease: "easeInOut",
                    delay: index * 0.5
                  }}
                  className="absolute inset-0 -z-10 rounded-3xl blur-xl"
                  style={{ backgroundColor: step.color }}
                />
              </motion.div>

              {/* Value token animation */}
              <motion.div
                initial={{ scale: 0, x: 0 }}
                whileInView={{ scale: [0, 1, 1, 0], x: [0, 0, 80, 80] }}
                viewport={{ once: true }}
                transition={{ 
                  duration: 2,
                  delay: step.delay + 0.5,
                  times: [0, 0.2, 0.8, 1]
                }}
                className="absolute top-1/2 -translate-y-1/2 right-0 w-8 h-8 rounded-full flex items-center justify-center text-white text-xs shadow-lg"
                style={{ backgroundColor: step.color }}
              >
                €
              </motion.div>
            </motion.div>

            {/* Arrow between steps */}
            {index < steps.length - 1 && (
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: step.delay + 0.3 }}
                className="hidden md:block"
              >
                <motion.div
                  animate={{ x: [0, 5, 0] }}
                  transition={{ 
                    duration: 1.5,
                    repeat: Infinity,
                    ease: "easeInOut"
                  }}
                >
                  <ArrowRight className="text-gray-300" size={32} />
                </motion.div>
              </motion.div>
            )}
          </div>
        ))}
      </div>

      {/* Animated connection line */}
      <motion.div
        initial={{ scaleX: 0 }}
        whileInView={{ scaleX: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 1.5, delay: 0.5 }}
        className="absolute top-1/2 left-0 right-0 h-0.5 bg-gradient-to-r from-[#2CBFAE] via-[#F5B453] to-[#2CBFAE] opacity-20 origin-left"
        style={{ transform: 'translateY(-50%)' }}
      />
    </div>
  );
}
