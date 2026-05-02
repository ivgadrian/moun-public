import { motion } from "motion/react";
import { TrendingUp, Users, ShoppingBag, ArrowUp } from "lucide-react";

export function MerchantDashboardMockup() {
  const stats = [
    { label: "Today's Visits", value: "47", change: "+12%", icon: Users, color: "#2CBFAE" },
    { label: "Repeat Rate", value: "68%", change: "+5%", icon: TrendingUp, color: "#F5B453" },
    { label: "Avg. Value", value: "€23", change: "+8%", icon: ShoppingBag, color: "#2CBFAE" },
  ];

  return (
    <div className="relative w-full max-w-4xl mx-auto">
      {/* Main dashboard card */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        className="bg-white rounded-3xl shadow-2xl border border-gray-100 overflow-hidden"
      >
        {/* Header */}
        <div className="bg-gradient-to-r from-[#E8F7F5] to-[#FEF6E8] px-8 py-6 border-b border-gray-100">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600 mb-1">Your Dashboard</p>
              <h3 className="text-2xl text-[#1a1a1a]">Today's Performance</h3>
            </div>
            <div className="text-xs text-gray-500">Live</div>
          </div>
        </div>

        {/* Stats grid */}
        <div className="p-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
            {stats.map((stat, index) => (
              <motion.div
                key={stat.label}
                initial={{ y: 20, opacity: 0 }}
                whileInView={{ y: 0, opacity: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.2 + index * 0.1 }}
                className="bg-gradient-to-br from-gray-50 to-white rounded-2xl p-6 border border-gray-100 hover:shadow-lg transition-all"
              >
                <div className="flex items-start justify-between mb-4">
                  <div 
                    className="w-12 h-12 rounded-xl flex items-center justify-center"
                    style={{ backgroundColor: `${stat.color}20` }}
                  >
                    <stat.icon style={{ color: stat.color }} size={24} />
                  </div>
                  <div className="flex items-center gap-1 text-green-600 text-sm">
                    <ArrowUp size={14} />
                    <span>{stat.change}</span>
                  </div>
                </div>
                <p className="text-3xl text-[#1a1a1a] mb-1">{stat.value}</p>
                <p className="text-sm text-gray-500">{stat.label}</p>
              </motion.div>
            ))}
          </div>

          {/* Chart visualization */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.5 }}
            className="bg-gradient-to-br from-[#E8F7F5] to-white rounded-2xl p-6"
          >
            <p className="text-sm text-gray-600 mb-4">Weekly trend</p>
            <div className="flex items-end justify-between h-32 gap-2">
              {[45, 62, 55, 73, 68, 82, 47].map((height, index) => (
                <motion.div
                  key={index}
                  initial={{ height: 0 }}
                  whileInView={{ height: `${height}%` }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.8, delay: 0.7 + index * 0.1 }}
                  className="flex-1 bg-gradient-to-t from-[#2CBFAE] to-[#2CBFAE]/60 rounded-t-lg relative group"
                  style={{ minHeight: '8px' }}
                >
                  {/* Tooltip on hover */}
                  <div className="absolute -top-8 left-1/2 -translate-x-1/2 bg-[#1a1a1a] text-white text-xs px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">
                    {height} visits
                  </div>
                </motion.div>
              ))}
            </div>
            <div className="flex justify-between mt-2 text-xs text-gray-400">
              {['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].map(day => (
                <span key={day}>{day}</span>
              ))}
            </div>
          </motion.div>

          {/* Insight card */}
          <motion.div
            initial={{ y: 20, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.9 }}
            className="mt-6 bg-gradient-to-r from-[#2CBFAE]/10 to-[#F5B453]/10 rounded-2xl p-6 border border-[#2CBFAE]/20"
          >
            <div className="flex items-start gap-4">
              <div className="w-10 h-10 rounded-full bg-[#2CBFAE] flex items-center justify-center flex-shrink-0">
                <TrendingUp className="text-white" size={20} />
              </div>
              <div>
                <h4 className="text-[#1a1a1a] mb-1">Insight</h4>
                <p className="text-sm text-gray-600">
                  Thursday afternoons show highest repeat visit rate. Consider launching your next campaign then.
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </motion.div>

      {/* Floating elements */}
      <motion.div
        initial={{ scale: 0, opacity: 0 }}
        whileInView={{ scale: 1, opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5, delay: 1.2 }}
        className="absolute -top-4 -right-4 bg-[#F5B453] text-white px-4 py-2 rounded-full text-sm shadow-lg"
      >
        Real-time data
      </motion.div>
    </div>
  );
}
