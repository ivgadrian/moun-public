import { motion } from "motion/react";
import { MapPin, Phone, Clock, Mail, ArrowRight, Search, MapPinned } from "lucide-react";

interface BrandsPageProps {
  onNavigate: (page: string) => void;
}

export function BrandsPage({ onNavigate }: BrandsPageProps) {
  const brands = [
    {
      name: "Boiler Coffee Shop",
      category: "Coffee Shop",
      location: "1 Ing. Slaniceanu Nicolae, Bucharest",
      phone: "+31 20 123 4567",
      email: "hello@boilercoffee.com",
      hours: "Mon-Fri: 7:00-19:00, Sat-Sun: 8:00-18:00",
      color: "#2CBFAE"
    },
    {
      name: "Artisan Bakery",
      category: "Bakery",
      location: "45 Prinsengracht, Amsterdam",
      phone: "+31 20 234 5678",
      email: "info@artisanbakery.nl",
      hours: "Mon-Sat: 6:00-18:00, Sun: 8:00-14:00",
      color: "#F5B453"
    },
    {
      name: "Green Leaf Wellness",
      category: "Wellness",
      location: "78 Herengracht, Amsterdam",
      phone: "+31 20 345 6789",
      email: "contact@greenleaf.nl",
      hours: "Mon-Fri: 9:00-20:00, Sat: 10:00-18:00",
      color: "#2CBFAE"
    },
    {
      name: "Book Corner",
      category: "Bookstore",
      location: "22 Keizersgracht, Amsterdam",
      phone: "+31 20 456 7890",
      email: "info@bookcorner.nl",
      hours: "Mon-Sat: 10:00-19:00, Sun: 12:00-17:00",
      color: "#F5B453"
    },
    {
      name: "Fresh Market Deli",
      category: "Deli",
      location: "56 Utrechtsestraat, Amsterdam",
      phone: "+31 20 567 8901",
      email: "hello@freshmarket.nl",
      hours: "Mon-Sat: 8:00-20:00, Sun: 9:00-18:00",
      color: "#2CBFAE"
    },
  ];

  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="pt-40 pb-20 px-6 lg:px-8 bg-gradient-to-b from-[#FAFAFA] to-white relative overflow-hidden">
        {/* Subtle background pattern */}
        <div className="absolute inset-0 opacity-[0.03]">
          <div className="absolute top-20 left-10 w-96 h-96 rounded-full bg-[#2CBFAE] blur-3xl" />
          <div className="absolute bottom-20 right-10 w-96 h-96 rounded-full bg-[#F5B453] blur-3xl" />
        </div>

        <div className="max-w-5xl mx-auto text-center relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white border border-gray-200 shadow-sm mb-8"
          >
            <MapPinned className="text-[#2CBFAE]" size={16} />
            <span className="text-sm text-gray-700">Partner Network</span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-5xl lg:text-7xl tracking-tight text-[#1a1a1a] mb-6 leading-[1.1]"
          >
            Discover MOUN partners
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-xl text-gray-600 mb-10 max-w-3xl mx-auto leading-relaxed"
          >
            Local businesses where you can earn and spend rewards. One network, endless possibilities.
          </motion.p>
        </div>
      </section>

      {/* Suggest a Brand Banner */}
      <section className="px-6 lg:px-8 pb-12">
        <div className="max-w-5xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="bg-gradient-to-r from-[#E8F7F5] to-[#FEF6E8] rounded-3xl p-8 lg:p-10 border border-gray-100 shadow-sm"
          >
            <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
              <div className="flex-1">
                <h3 className="text-2xl text-[#1a1a1a] mb-2">
                  Don't see your favorite brand?
                </h3>
                <p className="text-gray-600">
                  Tell us about them and we'll reach out to bring them into the MOUN network
                </p>
              </div>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="px-8 py-4 bg-[#1a1a1a] text-white hover:bg-[#2CBFAE] transition-all duration-300 rounded-xl inline-flex items-center gap-2 shadow-lg whitespace-nowrap"
              >
                Suggest a brand
                <ArrowRight size={20} />
              </motion.button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Brands List */}
      <section className="py-12 px-6 lg:px-8 pb-24">
        <div className="max-w-5xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="mb-8"
          >
            <p className="text-gray-500">
              <span className="text-[#1a1a1a]">{brands.length}</span> partners in Amsterdam
            </p>
          </motion.div>

          <div className="space-y-4">
            {brands.map((brand, index) => (
              <motion.div
                key={brand.name}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.4 + index * 0.1 }}
                className="bg-white rounded-2xl p-6 lg:p-8 shadow-sm hover:shadow-lg transition-all border border-gray-100 group"
              >
                <div className="flex flex-col lg:flex-row gap-6">
                  {/* Brand Icon */}
                  <div className="flex-shrink-0">
                    <div 
                      className="w-16 h-16 rounded-2xl flex items-center justify-center shadow-md group-hover:scale-110 transition-transform"
                      style={{ backgroundColor: brand.color }}
                    >
                      <span className="text-white text-2xl">
                        {brand.name.charAt(0)}
                      </span>
                    </div>
                  </div>

                  {/* Brand Info */}
                  <div className="flex-1 space-y-4">
                    {/* Name & Category */}
                    <div>
                      <h3 className="text-2xl text-[#1a1a1a] mb-1">
                        {brand.name}
                      </h3>
                      <p className="text-sm text-gray-500">{brand.category}</p>
                    </div>

                    {/* Details Grid */}
                    <div className="grid md:grid-cols-2 gap-4">
                      {/* Location */}
                      <div className="flex items-start gap-3">
                        <div className="w-10 h-10 rounded-lg bg-gray-50 flex items-center justify-center flex-shrink-0">
                          <MapPin className="text-gray-600" size={18} />
                        </div>
                        <div>
                          <p className="text-xs text-gray-500 mb-1">Location</p>
                          <p className="text-gray-700">{brand.location}</p>
                        </div>
                      </div>

                      {/* Phone */}
                      <div className="flex items-start gap-3">
                        <div className="w-10 h-10 rounded-lg bg-gray-50 flex items-center justify-center flex-shrink-0">
                          <Phone className="text-gray-600" size={18} />
                        </div>
                        <div>
                          <p className="text-xs text-gray-500 mb-1">Phone</p>
                          <a 
                            href={`tel:${brand.phone}`}
                            className="text-gray-700 hover:text-[#2CBFAE] transition-colors"
                          >
                            {brand.phone}
                          </a>
                        </div>
                      </div>

                      {/* Email */}
                      <div className="flex items-start gap-3">
                        <div className="w-10 h-10 rounded-lg bg-gray-50 flex items-center justify-center flex-shrink-0">
                          <Mail className="text-gray-600" size={18} />
                        </div>
                        <div>
                          <p className="text-xs text-gray-500 mb-1">Email</p>
                          <a 
                            href={`mailto:${brand.email}`}
                            className="text-gray-700 hover:text-[#2CBFAE] transition-colors"
                          >
                            {brand.email}
                          </a>
                        </div>
                      </div>

                      {/* Hours */}
                      <div className="flex items-start gap-3">
                        <div className="w-10 h-10 rounded-lg bg-gray-50 flex items-center justify-center flex-shrink-0">
                          <Clock className="text-gray-600" size={18} />
                        </div>
                        <div>
                          <p className="text-xs text-gray-500 mb-1">Open hours</p>
                          <p className="text-gray-700 text-sm">{brand.hours}</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 px-6 lg:px-8 bg-gradient-to-br from-[#E8F7F5] via-[#FAFAFA] to-[#FEF6E8]">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-4xl lg:text-5xl tracking-tight text-[#1a1a1a] mb-6">
              Ready to start earning?
            </h2>
            <p className="text-xl text-gray-600 mb-10">
              Visit any partner location and scan the QR code to begin
            </p>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => onNavigate("consumers")}
              className="px-10 py-5 bg-[#1a1a1a] text-white hover:bg-[#2CBFAE] transition-all duration-300 rounded-xl inline-flex items-center gap-2 shadow-xl text-lg"
            >
              Learn how it works
              <ArrowRight size={22} />
            </motion.button>
          </motion.div>
        </div>
      </section>
    </div>
  );
}