import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { ArrowRight, ArrowLeft, Check, QrCode, Zap, Upload, X } from "lucide-react";

interface JoinProgramPageProps {
  onNavigate: (page: string) => void;
}

export function JoinProgramPage({ onNavigate }: JoinProgramPageProps) {
  const [showConfirmation, setShowConfirmation] = useState(false);
  const [activeSection, setActiveSection] = useState(1);
  const [maxSectionReached, setMaxSectionReached] = useState(1); // Track the highest section user has accessed
  const [logoFile, setLogoFile] = useState<File | null>(null);
  const [logoPreview, setLogoPreview] = useState<string | null>(null);
  const [formData, setFormData] = useState({
    shopName: "",
    category: "",
    address: "",
    city: "",
    country: "",
    phone: "",
    userName: "",
    userEmail: "",
    integrationType: "qr",
    apiKey: "",
    posBrand: "",
    posProvider: "",
    customPosBrand: "",
    customPosProvider: "",
    plan: "basic",
    openingHours: {
      monday: { open: true, start: "09:00", end: "17:00" },
      tuesday: { open: true, start: "09:00", end: "17:00" },
      wednesday: { open: true, start: "09:00", end: "17:00" },
      thursday: { open: true, start: "09:00", end: "17:00" },
      friday: { open: true, start: "09:00", end: "17:00" },
      saturday: { open: true, start: "10:00", end: "16:00" },
      sunday: { open: false, start: "09:00", end: "17:00" },
    },
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setShowConfirmation(true);
  };

  const categories = [
    "Coffee shop",
    "Restaurant",
    "Retail",
    "Fitness & Wellness",
    "Beauty & Spa",
    "Professional Services",
    "Other",
  ];

  const days = ["monday", "tuesday", "wednesday", "thursday", "friday", "saturday", "sunday"] as const;

  // Check if section is completed
  const isSection1Complete = formData.shopName.trim() !== "" && formData.category !== "";
  const isSection2Complete = 
    formData.address.trim() !== "" && 
    formData.city.trim() !== "" && 
    formData.country.trim() !== "" && 
    formData.phone.trim() !== "";
  const isSection3Complete = formData.userName.trim() !== "" && formData.userEmail.trim() !== "";
  const isSection4Complete = formData.integrationType !== "";
  const isSection5Complete = formData.plan !== "";

  const canGoNext = () => {
    if (activeSection === 1) return isSection1Complete;
    if (activeSection === 2) return isSection2Complete;
    if (activeSection === 3) return isSection3Complete;
    if (activeSection === 4) return isSection4Complete;
    if (activeSection === 5) return isSection5Complete;
    return false;
  };

  const handleNext = () => {
    if (canGoNext() && activeSection <= 5) {
      setActiveSection(activeSection + 1);
      setMaxSectionReached(Math.max(maxSectionReached, activeSection + 1));
    }
  };

  const handlePrevious = () => {
    if (activeSection > 1) {
      setActiveSection(activeSection - 1);
    }
  };

  const handleLogoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      // Validate file type
      if (!file.type.startsWith('image/')) {
        alert('Please upload an image file');
        return;
      }
      
      // Validate file size (max 5MB)
      if (file.size > 5 * 1024 * 1024) {
        alert('Please upload an image smaller than 5MB');
        return;
      }

      setLogoFile(file);
      
      // Create preview
      const reader = new FileReader();
      reader.onloadend = () => {
        setLogoPreview(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleRemoveLogo = () => {
    setLogoFile(null);
    setLogoPreview(null);
  };

  // Scroll to top when confirmation screen is shown
  useEffect(() => {
    if (showConfirmation) {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, [showConfirmation]);

  if (showConfirmation) {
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
              Your first location is ready
            </h1>

            <p className="text-xl text-gray-600 mb-12 max-w-2xl mx-auto">
              Welcome to MOUN. Let's turn your daily transactions into insights and repeat visits.
            </p>

            {/* QR Code Display */}
            <div className="bg-white rounded-3xl p-8 lg:p-12 shadow-2xl border border-gray-100 mb-12 max-w-md mx-auto">
              <div className="text-center mb-6">
                <h3 className="text-xl text-[#1a1a1a] mb-2">Your personalized QR code</h3>
                <p className="text-sm text-gray-500">Place this at your checkout counter</p>
              </div>

              {/* QR Code with optional logo */}
              <div className="relative w-64 h-64 mx-auto mb-6 bg-white rounded-2xl border-2 border-gray-200 p-4 flex items-center justify-center">
                {/* QR Code Pattern Background */}
                <div className="absolute inset-0 flex items-center justify-center">
                  <svg 
                    viewBox="0 0 200 200" 
                    className="w-full h-full"
                    style={{ imageRendering: 'pixelated' }}
                  >
                    {/* QR Code pattern mockup */}
                    <rect x="0" y="0" width="200" height="200" fill="white"/>
                    
                    {/* Top-left position marker */}
                    <rect x="10" y="10" width="60" height="60" fill="black"/>
                    <rect x="20" y="20" width="40" height="40" fill="white"/>
                    <rect x="30" y="30" width="20" height="20" fill="black"/>
                    
                    {/* Top-right position marker */}
                    <rect x="130" y="10" width="60" height="60" fill="black"/>
                    <rect x="140" y="20" width="40" height="40" fill="white"/>
                    <rect x="150" y="30" width="20" height="20" fill="black"/>
                    
                    {/* Bottom-left position marker */}
                    <rect x="10" y="130" width="60" height="60" fill="black"/>
                    <rect x="20" y="140" width="40" height="40" fill="white"/>
                    <rect x="30" y="150" width="20" height="20" fill="black"/>
                    
                    {/* Random QR pattern blocks */}
                    <rect x="80" y="10" width="10" height="10" fill="black"/>
                    <rect x="100" y="10" width="10" height="10" fill="black"/>
                    <rect x="80" y="30" width="10" height="10" fill="black"/>
                    <rect x="90" y="40" width="10" height="10" fill="black"/>
                    <rect x="110" y="30" width="10" height="10" fill="black"/>
                    <rect x="10" y="80" width="10" height="10" fill="black"/>
                    <rect x="30" y="80" width="10" height="10" fill="black"/>
                    <rect x="50" y="80" width="10" height="10" fill="black"/>
                    <rect x="60" y="90" width="10" height="10" fill="black"/>
                    <rect x="80" y="80" width="10" height="10" fill="black"/>
                    <rect x="90" y="90" width="10" height="10" fill="black"/>
                    <rect x="100" y="80" width="10" height="10" fill="black"/>
                    <rect x="110" y="90" width="10" height="10" fill="black"/>
                    <rect x="130" y="80" width="10" height="10" fill="black"/>
                    <rect x="150" y="80" width="10" height="10" fill="black"/>
                    <rect x="170" y="80" width="10" height="10" fill="black"/>
                    <rect x="180" y="90" width="10" height="10" fill="black"/>
                    <rect x="190" y="100" width="10" height="10" fill="black"/>
                    <rect x="80" y="100" width="10" height="10" fill="black"/>
                    <rect x="100" y="110" width="10" height="10" fill="black"/>
                    <rect x="120" y="100" width="10" height="10" fill="black"/>
                    <rect x="80" y="130" width="10" height="10" fill="black"/>
                    <rect x="100" y="130" width="10" height="10" fill="black"/>
                    <rect x="110" y="140" width="10" height="10" fill="black"/>
                    <rect x="130" y="130" width="10" height="10" fill="black"/>
                    <rect x="150" y="140" width="10" height="10" fill="black"/>
                    <rect x="170" y="130" width="10" height="10" fill="black"/>
                    <rect x="180" y="140" width="10" height="10" fill="black"/>
                    <rect x="190" y="150" width="10" height="10" fill="black"/>
                    <rect x="80" y="160" width="10" height="10" fill="black"/>
                    <rect x="100" y="170" width="10" height="10" fill="black"/>
                    <rect x="120" y="160" width="10" height="10" fill="black"/>
                    <rect x="140" y="170" width="10" height="10" fill="black"/>
                    <rect x="160" y="160" width="10" height="10" fill="black"/>
                    <rect x="180" y="170" width="10" height="10" fill="black"/>
                  </svg>
                </div>

                {/* Logo overlay in center if uploaded */}
                {logoPreview && (
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="w-16 h-16 bg-white rounded-lg shadow-lg border-2 border-gray-100 p-1 flex items-center justify-center">
                      <img 
                        src={logoPreview} 
                        alt="Your logo" 
                        className="w-full h-full object-contain"
                      />
                    </div>
                  </div>
                )}
              </div>

              {/* QR Code Info */}
              <div className="space-y-2 text-center">
                <p className="text-sm text-gray-700 font-medium">{formData.shopName}</p>
                <p className="text-xs text-gray-500">Scan to earn rewards</p>
              </div>

              {/* Download button */}
              <div className="mt-6 pt-6 border-t border-gray-100">
                <button className="w-full px-6 py-3 bg-[#2CBFAE] text-white hover:bg-[#24a89a] transition-all duration-300 rounded-xl inline-flex items-center justify-center gap-2 text-sm">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path>
                    <polyline points="7 10 12 15 17 10"></polyline>
                    <line x1="12" y1="15" x2="12" y2="3"></line>
                  </svg>
                  Download QR code
                </button>
              </div>
            </div>

            {/* What happens next */}
            <div className="bg-[#FAFAFA] rounded-2xl p-8 mb-12 text-left">
              <h3 className="text-lg text-[#1a1a1a] mb-6">What happens next</h3>
              <div className="space-y-4">
                <div className="flex items-start gap-4">
                  <div className="w-6 h-6 rounded-full bg-[#2CBFAE] flex items-center justify-center flex-shrink-0 mt-0.5">
                    <Check size={14} className="text-white" strokeWidth={3} />
                  </div>
                  <p className="text-gray-600">Your merchant account is created</p>
                </div>
                <div className="flex items-start gap-4">
                  <div className="w-6 h-6 rounded-full bg-[#2CBFAE] flex items-center justify-center flex-shrink-0 mt-0.5">
                    <Check size={14} className="text-white" strokeWidth={3} />
                  </div>
                  <p className="text-gray-600">Check your email to activate your account</p>
                </div>
                <div className="flex items-start gap-4">
                  <div className="w-6 h-6 rounded-full bg-[#2CBFAE] flex items-center justify-center flex-shrink-0 mt-0.5">
                    <Check size={14} className="text-white" strokeWidth={3} />
                  </div>
                  <p className="text-gray-600">You can add staff or connect POS anytime</p>
                </div>
                <div className="flex items-start gap-4">
                  <div className="w-6 h-6 rounded-full bg-[#2CBFAE] flex items-center justify-center flex-shrink-0 mt-0.5">
                    <Check size={14} className="text-white" strokeWidth={3} />
                  </div>
                  <p className="text-gray-600">You can add more locations under the same brand</p>
                </div>
              </div>
            </div>

            {/* CTAs */}
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => window.location.href = "https://limb-taste-36472431.figma.site"}
                className="px-10 py-5 bg-[#1a1a1a] text-white hover:bg-[#2CBFAE] transition-all duration-300 rounded-xl inline-flex items-center gap-2 shadow-xl text-lg w-full sm:w-auto justify-center"
              >
                Go to the app
                <ArrowRight size={22} />
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="px-10 py-5 bg-white text-[#1a1a1a] border-2 border-gray-200 hover:border-[#2CBFAE] transition-all duration-300 rounded-xl inline-flex items-center gap-2 text-lg w-full sm:w-auto justify-center"
              >
                Add another location
              </motion.button>
            </div>
          </motion.div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white py-24 px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h1 className="text-5xl lg:text-6xl tracking-tight text-[#1a1a1a] mb-4">
            Join MOUN
          </h1>
          <p className="text-xl text-gray-600 mb-3 max-w-2xl mx-auto">
            Create your shop account and start turning daily transactions into insights and repeat visits.
          </p>
          <p className="text-sm text-gray-500">
            You can add more locations and upgrade your setup at any time.
          </p>
        </motion.div>

        {/* Tab Navigation */}
        <div className="mb-8">
          <div className="flex items-center justify-between border-b border-gray-200">
            {[
              { num: 1, label: "Brand details", complete: isSection1Complete },
              { num: 2, label: "Location & contact", complete: isSection2Complete },
              { num: 3, label: "User Account", complete: isSection3Complete },
              { num: 4, label: "Integration", complete: isSection4Complete },
              { num: 5, label: "Choose your plan", complete: isSection5Complete },
            ].map((tab) => {
              // Determine if this tab can be clicked based on maxSectionReached
              const isClickable = tab.num <= maxSectionReached;
              
              return (
                <button
                  key={tab.num}
                  type="button"
                  onClick={() => isClickable && setActiveSection(tab.num)}
                  disabled={!isClickable}
                  className={`flex-1 pb-4 relative transition-all ${
                    activeSection === tab.num 
                      ? "text-[#2CBFAE]" 
                      : isClickable 
                        ? "text-gray-500 hover:text-gray-700 cursor-pointer" 
                        : "text-gray-300 cursor-not-allowed"
                  }`}
                >
                  <div className="flex flex-col items-center gap-2">
                    <div
                      className={`w-8 h-8 rounded-full flex items-center justify-center text-sm transition-all ${
                        !isClickable
                          ? "bg-gray-50 text-gray-300"
                          : tab.complete
                          ? "bg-[#2CBFAE] text-white"
                          : activeSection === tab.num
                          ? "bg-[#2CBFAE] text-white"
                          : "bg-gray-100 text-gray-400"
                      }`}
                    >
                      {/* Show checkmark for mandatory sections when complete */}
                      {tab.complete && (tab.num === 1 || tab.num === 2 || tab.num === 3) ? (
                        <Check size={16} strokeWidth={2.5} />
                      ) : (
                        tab.num
                      )}
                    </div>
                    <span className="text-xs sm:text-sm font-medium hidden sm:block">{tab.label}</span>
                  </div>
                  {/* Active indicator */}
                  {activeSection === tab.num && (
                    <motion.div
                      layoutId="activeTab"
                      className="absolute bottom-0 left-0 right-0 h-0.5 bg-[#2CBFAE]"
                      transition={{ duration: 0.3 }}
                    />
                  )}
                </button>
              );
            })}
          </div>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit}>
          <AnimatePresence mode="wait">
            {/* Section 1: Brand Details */}
            {activeSection === 1 && (
              <motion.div
                key="section1"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.3 }}
                className="bg-white border border-gray-200 rounded-2xl p-8 space-y-6"
              >
                <div>
                  <h2 className="text-2xl text-[#1a1a1a] mb-2">Brand details</h2>
                  <p className="text-sm text-gray-500">Tell us about your shop</p>
                </div>

                <div>
                  <label htmlFor="shopName" className="block text-sm text-gray-700 mb-2">
                    Shop name *
                  </label>
                  <input
                    type="text"
                    id="shopName"
                    required
                    placeholder="e.g. Ototo Coffee"
                    value={formData.shopName}
                    onChange={(e) => setFormData({ ...formData, shopName: e.target.value })}
                    className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#2CBFAE] focus:border-transparent transition-all"
                  />
                </div>

                <div>
                  <label htmlFor="category" className="block text-sm text-gray-700 mb-2">
                    Business category *
                  </label>
                  <select
                    id="category"
                    required
                    value={formData.category}
                    onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                    className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#2CBFAE] focus:border-transparent transition-all"
                  >
                    <option value="">Select a category</option>
                    {categories.map((cat) => (
                      <option key={cat} value={cat}>
                        {cat}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Logo Upload */}
                <div>
                  <label className="block text-sm text-gray-700 mb-2">
                    Upload logo (optional)
                  </label>
                  <p className="text-xs text-gray-500 mb-3">
                    Your logo will be used to generate a personalized QR code
                  </p>
                  
                  {!logoPreview ? (
                    <label className="block">
                      <input
                        type="file"
                        accept="image/*"
                        onChange={handleLogoUpload}
                        className="hidden"
                      />
                      <div className="w-full px-4 py-8 border-2 border-dashed border-gray-300 rounded-xl hover:border-[#2CBFAE] transition-all cursor-pointer bg-gray-50 hover:bg-[#2CBFAE]/5">
                        <div className="flex flex-col items-center gap-3">
                          <div className="w-12 h-12 rounded-full bg-white border border-gray-200 flex items-center justify-center">
                            <Upload className="text-gray-400" size={20} />
                          </div>
                          <div className="text-center">
                            <p className="text-sm text-gray-700 mb-1">
                              <span className="text-[#2CBFAE] font-medium">Click to upload</span> or drag and drop
                            </p>
                            <p className="text-xs text-gray-500">PNG, JPG, or SVG (max 5MB)</p>
                          </div>
                        </div>
                      </div>
                    </label>
                  ) : (
                    <div className="relative w-full p-4 border-2 border-gray-200 rounded-xl bg-gray-50">
                      <div className="flex items-center gap-4">
                        <div className="w-20 h-20 rounded-xl bg-white border border-gray-200 flex items-center justify-center overflow-hidden flex-shrink-0">
                          <img 
                            src={logoPreview} 
                            alt="Logo preview" 
                            className="w-full h-full object-contain"
                          />
                        </div>
                        <div className="flex-1 min-w-0">
                          <p className="text-sm text-gray-700 font-medium truncate">{logoFile?.name}</p>
                          <p className="text-xs text-gray-500 mt-1">
                            {logoFile && (logoFile.size / 1024).toFixed(1)} KB
                          </p>
                        </div>
                        <button
                          type="button"
                          onClick={handleRemoveLogo}
                          className="w-8 h-8 rounded-lg bg-white border border-gray-200 hover:border-red-300 hover:bg-red-50 transition-all flex items-center justify-center flex-shrink-0"
                        >
                          <X size={16} className="text-gray-500 hover:text-red-500" />
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              </motion.div>
            )}

            {/* Section 2: Location & Contact */}
            {activeSection === 2 && (
              <motion.div
                key="section2"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.3 }}
                className="bg-white border border-gray-200 rounded-2xl p-8 space-y-8"
              >
                <div>
                  <h2 className="text-2xl text-[#1a1a1a] mb-2">Location & contact</h2>
                  <p className="text-sm text-gray-500">Address, contact, and opening hours</p>
                </div>

                {/* Location details */}
                <div>
                  <h4 className="text-base text-[#1a1a1a] mb-4">Location details</h4>
                  <div className="space-y-4">
                    <div>
                      <label htmlFor="address" className="block text-sm text-gray-700 mb-2">
                        Street address *
                      </label>
                      <input
                        type="text"
                        id="address"
                        required
                        placeholder="123 Victoriei Bd"
                        value={formData.address}
                        onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                        className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#2CBFAE] focus:border-transparent transition-all"
                      />
                    </div>
                    <div className="grid md:grid-cols-2 gap-4">
                      <div>
                        <label htmlFor="city" className="block text-sm text-gray-700 mb-2">
                          City *
                        </label>
                        <input
                          type="text"
                          id="city"
                          required
                          placeholder="Bucharest"
                          value={formData.city}
                          onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                          className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#2CBFAE] focus:border-transparent transition-all"
                        />
                      </div>
                      <div>
                        <label htmlFor="country" className="block text-sm text-gray-700 mb-2">
                          Country *
                        </label>
                        <input
                          type="text"
                          id="country"
                          required
                          placeholder="Romania"
                          value={formData.country}
                          onChange={(e) => setFormData({ ...formData, country: e.target.value })}
                          className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#2CBFAE] focus:border-transparent transition-all"
                        />
                      </div>
                    </div>
                    <p className="text-sm text-gray-500">
                      This helps customers discover you and enables location-based insights.
                    </p>
                  </div>
                </div>

                {/* Contact */}
                <div>
                  <h4 className="text-base text-[#1a1a1a] mb-4">Contact</h4>
                  <div>
                    <label htmlFor="phone" className="block text-sm text-gray-700 mb-2">
                      Phone number *
                    </label>
                    <input
                      type="tel"
                      id="phone"
                      required
                      placeholder="+4 (0712) 345-678"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#2CBFAE] focus:border-transparent transition-all"
                    />
                    <p className="text-sm text-gray-500 mt-2">
                      Used only for operational communication and account security.
                    </p>
                  </div>
                </div>

                {/* Opening hours */}
                <div>
                  <h4 className="text-base text-[#1a1a1a] mb-4">Opening hours</h4>
                  <div className="space-y-3">
                    {days.map((day) => (
                      <div key={day} className="flex items-center gap-4">
                        <div className="w-28 capitalize text-sm text-gray-700">{day}</div>
                        <label className="flex items-center gap-2 cursor-pointer">
                          <input
                            type="checkbox"
                            checked={formData.openingHours[day].open}
                            onChange={(e) =>
                              setFormData({
                                ...formData,
                                openingHours: {
                                  ...formData.openingHours,
                                  [day]: { ...formData.openingHours[day], open: e.target.checked },
                                },
                              })
                            }
                            className="w-5 h-5 rounded border-gray-300 text-[#2CBFAE] focus:ring-[#2CBFAE]"
                          />
                          <span className="text-sm text-gray-600">Open</span>
                        </label>
                        {formData.openingHours[day].open && (
                          <div className="flex items-center gap-2 flex-1">
                            <input
                              type="time"
                              value={formData.openingHours[day].start}
                              onChange={(e) =>
                                setFormData({
                                  ...formData,
                                  openingHours: {
                                    ...formData.openingHours,
                                    [day]: { ...formData.openingHours[day], start: e.target.value },
                                  },
                                })
                              }
                              className="px-3 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#2CBFAE] focus:border-transparent transition-all text-sm"
                            />
                            <span className="text-gray-400 text-sm">to</span>
                            <input
                              type="time"
                              value={formData.openingHours[day].end}
                              onChange={(e) =>
                                setFormData({
                                  ...formData,
                                  openingHours: {
                                    ...formData.openingHours,
                                    [day]: { ...formData.openingHours[day], end: e.target.value },
                                  },
                                })
                              }
                              className="px-3 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#2CBFAE] focus:border-transparent transition-all text-sm"
                            />
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                  <p className="text-sm text-gray-500 mt-3">
                    Used to align insights and campaigns with real operating hours.
                  </p>
                </div>
              </motion.div>
            )}

            {/* Section 3: User */}
            {activeSection === 3 && (
              <motion.div
                key="section3"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.3 }}
                className="bg-white border border-gray-200 rounded-2xl p-8 space-y-6"
              >
                <div>
                  <h2 className="text-2xl text-[#1a1a1a] mb-2">User Account</h2>
                  <p className="text-sm text-gray-500">Add the admin user to your account</p>
                </div>

                <div>
                  <label htmlFor="userName" className="block text-sm text-gray-700 mb-2">
                    User name *
                  </label>
                  <input
                    type="text"
                    id="userName"
                    required
                    placeholder="e.g. Ion Popescu"
                    value={formData.userName}
                    onChange={(e) => setFormData({ ...formData, userName: e.target.value })}
                    className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#2CBFAE] focus:border-transparent transition-all"
                  />
                </div>

                <div>
                  <label htmlFor="userEmail" className="block text-sm text-gray-700 mb-2">
                    User email *
                  </label>
                  <input
                    type="email"
                    id="userEmail"
                    required
                    placeholder="e.g. ion.popescu@example.com"
                    value={formData.userEmail}
                    onChange={(e) => setFormData({ ...formData, userEmail: e.target.value })}
                    className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#2CBFAE] focus:border-transparent transition-all"
                  />
                </div>
              </motion.div>
            )}

            {/* Section 4: Integration */}
            {activeSection === 4 && (
              <motion.div
                key="section4"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.3 }}
                className="bg-white border border-gray-200 rounded-2xl p-8 space-y-6"
              >
                <div>
                  <h2 className="text-2xl text-[#1a1a1a] mb-2">Integration</h2>
                  <p className="text-sm text-gray-500">How would you like to get started?</p>
                </div>

                {/* POS Brand and Provider - Always visible */}
                <div className="space-y-4">
                  {/* POS Brand Row */}
                  <div className="grid md:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="posBrand" className="block text-sm text-gray-700 mb-2">
                        POS Brand
                      </label>
                      <select
                        id="posBrand"
                        value={formData.posBrand}
                        onChange={(e) => setFormData({ ...formData, posBrand: e.target.value })}
                        className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#2CBFAE] focus:border-transparent transition-all"
                      >
                        <option value="">Select a POS brand</option>
                        <option value="smartcash">SmartCash POS (Magister Software)</option>
                        <option value="gopos">GoPOS</option>
                        <option value="powerpos">Power POS (S2S)</option>
                        <option value="zucchetti">Zucchetti POS (Zucchetti Romania)</option>
                        <option value="luxpos">LuxPOS</option>
                        <option value="softtehnica">Soft Tehnica POS</option>
                        <option value="other">Other</option>
                      </select>
                    </div>

                    {/* Custom POS Brand field - shown on the right when "Other" is selected */}
                    {formData.posBrand === "other" && (
                      <motion.div
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.3 }}
                      >
                        <label htmlFor="customPosBrand" className="block text-sm text-gray-700 mb-2">
                          Enter POS Brand name
                        </label>
                        <input
                          type="text"
                          id="customPosBrand"
                          placeholder="Enter your POS brand"
                          value={formData.customPosBrand}
                          onChange={(e) => setFormData({ ...formData, customPosBrand: e.target.value })}
                          className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#2CBFAE] focus:border-transparent transition-all"
                        />
                      </motion.div>
                    )}
                  </div>

                  {/* POS Provider Row */}
                  <div className="grid md:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="posProvider" className="block text-sm text-gray-700 mb-2">
                        POS Provider
                      </label>
                      <select
                        id="posProvider"
                        value={formData.posProvider}
                        onChange={(e) => setFormData({ ...formData, posProvider: e.target.value })}
                        className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#2CBFAE] focus:border-transparent transition-all"
                      >
                        <option value="">Select a POS provider</option>
                        <option value="magister">Magister Software</option>
                        <option value="globalpos">GlobalPOS</option>
                        <option value="arobs">Arobs Transilvania Software</option>
                        <option value="zucchetti-provider">Zucchetti Romania</option>
                        <option value="sicap">SICAP / LuxPOS</option>
                        <option value="softtehnica-provider">Soft Tehnica</option>
                        <option value="other">Other</option>
                      </select>
                    </div>

                    {/* Custom POS Provider field - shown on the right when "Other" is selected */}
                    {formData.posProvider === "other" && (
                      <motion.div
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.3 }}
                      >
                        <label htmlFor="customPosProvider" className="block text-sm text-gray-700 mb-2">
                          Enter POS Provider name
                        </label>
                        <input
                          type="text"
                          id="customPosProvider"
                          placeholder="Enter your POS provider"
                          value={formData.customPosProvider}
                          onChange={(e) => setFormData({ ...formData, customPosProvider: e.target.value })}
                          className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#2CBFAE] focus:border-transparent transition-all"
                        />
                      </motion.div>
                    )}
                  </div>
                </div>

                {/* Integration options - Only shown when both POS Brand and Provider are selected */}
                {formData.posBrand && formData.posProvider && (formData.posBrand !== "other" || formData.customPosBrand) && (formData.posProvider !== "other" || formData.customPosProvider) && (
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.3 }}
                    className="grid md:grid-cols-2 gap-6"
                  >
                  {/* QR Option */}
                  <label
                    className={`relative flex flex-col p-6 border-2 rounded-2xl cursor-pointer transition-all ${
                      formData.integrationType === "qr"
                        ? "border-[#2CBFAE] bg-[#2CBFAE]/5"
                        : "border-gray-200 hover:border-gray-300"
                    }`}
                  >
                    <input
                      type="radio"
                      name="integration"
                      value="qr"
                      checked={formData.integrationType === "qr"}
                      onChange={(e) => setFormData({ ...formData, integrationType: e.target.value })}
                      className="sr-only"
                    />
                    <div className="flex items-start justify-between mb-4">
                      <QrCode className="text-[#2CBFAE]" size={24} />
                      {formData.integrationType === "qr" && (
                        <div className="w-6 h-6 rounded-full bg-[#2CBFAE] flex items-center justify-center">
                          <Check size={14} className="text-white" strokeWidth={3} />
                        </div>
                      )}
                    </div>
                    <h3 className="text-lg text-[#1a1a1a] mb-2">Static QR</h3>
                    <p className="text-sm text-gray-600 mb-4 flex-1">
                      We'll send you a beautifully designed QR code and everything you need to get started. No
                      technical setup required.
                    </p>
                    <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#2CBFAE]/10 text-[#2CBFAE] text-xs self-start">
                      Recommended
                    </div>
                  </label>

                  {/* POS Option */}
                  <label
                    className={`relative flex flex-col p-6 border-2 rounded-2xl cursor-pointer transition-all ${
                      formData.integrationType === "pos"
                        ? "border-[#2CBFAE] bg-[#2CBFAE]/5"
                        : "border-gray-200 hover:border-gray-300"
                    }`}
                  >
                    <input
                      type="radio"
                      name="integration"
                      value="pos"
                      checked={formData.integrationType === "pos"}
                      onChange={(e) => setFormData({ ...formData, integrationType: e.target.value })}
                      className="sr-only"
                    />
                    <div className="flex items-start justify-between mb-4">
                      <Zap className="text-[#F5B453]" size={24} />
                      {formData.integrationType === "pos" && (
                        <div className="w-6 h-6 rounded-full bg-[#2CBFAE] flex items-center justify-center">
                          <Check size={14} className="text-white" strokeWidth={3} />
                        </div>
                      )}
                    </div>
                    <h3 className="text-lg text-[#1a1a1a] mb-2">Connect your POS</h3>
                    <p className="text-sm text-gray-600 flex-1">
                      Connect your POS for real-time confirmation and advanced insights. You can also do this
                      later.
                    </p>
                  </label>

                  {formData.integrationType === "pos" && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: "auto" }}
                      transition={{ duration: 0.3 }}
                    >
                      <div>
                        <label htmlFor="apiKey" className="block text-sm text-gray-700 mb-2">
                          API key (optional)
                        </label>
                        <input
                          type="text"
                          id="apiKey"
                          placeholder="Enter your POS API key"
                          value={formData.apiKey}
                          onChange={(e) => setFormData({ ...formData, apiKey: e.target.value })}
                          className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#2CBFAE] focus:border-transparent transition-all"
                        />
                        <p className="text-sm text-gray-500 mt-2">
                          You can skip this step and connect your POS later from Settings.
                        </p>
                      </div>
                    </motion.div>
                  )}
                </motion.div>
                )}
              </motion.div>
            )}

            {/* Section 5: Plan Selection */}
            {activeSection === 5 && (
              <motion.div
                key="section5"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.3 }}
                className="bg-white border border-gray-200 rounded-2xl p-8 space-y-6"
              >
                <div>
                  <h2 className="text-2xl text-[#1a1a1a] mb-2">Choose your plan</h2>
                  <p className="text-sm text-gray-500">Select the plan that fits your needs</p>
                </div>

                <div className="grid md:grid-cols-3 gap-6">
                  {/* Starter Plan */}
                  <label
                    className={`relative flex flex-col p-6 border-2 rounded-2xl cursor-pointer transition-all ${
                      formData.plan === "basic"
                        ? "border-[#2CBFAE] bg-[#2CBFAE]/5"
                        : "border-gray-200 hover:border-gray-300"
                    }`}
                  >
                    <input
                      type="radio"
                      name="plan"
                      value="basic"
                      checked={formData.plan === "basic"}
                      onChange={(e) => setFormData({ ...formData, plan: e.target.value })}
                      className="sr-only"
                    />
                    <div className="flex items-start justify-between mb-4">
                      <div>
                        <h3 className="text-xl text-[#1a1a1a] mb-1">Starter</h3>
                        <p className="text-xs text-gray-500">Perfect for getting started</p>
                      </div>
                      {formData.plan === "basic" && (
                        <div className="w-6 h-6 rounded-full bg-[#2CBFAE] flex items-center justify-center">
                          <Check size={14} className="text-white" strokeWidth={3} />
                        </div>
                      )}
                    </div>
                    <div className="mb-4">
                      <div className="text-3xl text-[#1a1a1a] mb-1">Free</div>
                    </div>
                    <ul className="space-y-2 mb-4 flex-1">
                      <li className="flex items-start gap-2 text-sm text-gray-600">
                        <Check size={14} className="text-[#2CBFAE] mt-0.5 flex-shrink-0" />
                        Up to 100 consumers
                      </li>
                      <li className="flex items-start gap-2 text-sm text-gray-600">
                        <Check size={14} className="text-[#2CBFAE] mt-0.5 flex-shrink-0" />
                        QR code at checkout
                      </li>
                      <li className="flex items-start gap-2 text-sm text-gray-600">
                        <Check size={14} className="text-[#2CBFAE] mt-0.5 flex-shrink-0" />
                        Access to MOUN network
                      </li>
                      <li className="flex items-start gap-2 text-sm text-gray-600">
                        <Check size={14} className="text-[#2CBFAE] mt-0.5 flex-shrink-0" />
                        Email support
                      </li>
                    </ul>
                  </label>

                  {/* Growth Plan */}
                  <label
                    className={`relative flex flex-col p-6 border-2 rounded-2xl cursor-pointer transition-all ${
                      formData.plan === "standard"
                        ? "border-[#2CBFAE] bg-[#2CBFAE]/5"
                        : "border-gray-200 hover:border-gray-300"
                    }`}
                  >
                    <input
                      type="radio"
                      name="plan"
                      value="standard"
                      checked={formData.plan === "standard"}
                      onChange={(e) => setFormData({ ...formData, plan: e.target.value })}
                      className="sr-only"
                    />
                    <div className="absolute top-4 right-4 px-2 py-1 bg-[#2CBFAE] text-white text-xs rounded-full">
                      Recommended
                    </div>
                    <div className="flex items-start justify-between mb-4">
                      <div>
                        <h3 className="text-xl text-[#1a1a1a] mb-1">Growth</h3>
                        <p className="text-xs text-gray-500">Great for growing businesses</p>
                      </div>
                      {formData.plan === "standard" && (
                        <div className="w-6 h-6 rounded-full bg-[#2CBFAE] flex items-center justify-center">
                          <Check size={14} className="text-white" strokeWidth={3} />
                        </div>
                      )}
                    </div>
                    <div className="mb-4">
                      <div className="text-3xl text-[#1a1a1a] mb-1">
                        €89<span className="text-base text-gray-500">/mo</span>
                      </div>
                    </div>
                    <ul className="space-y-2 mb-4 flex-1">
                      <li className="flex items-start gap-2 text-sm text-gray-600">
                        <Check size={14} className="text-[#2CBFAE] mt-0.5 flex-shrink-0" />
                        Everything in Starter, plus:
                      </li>
                      <li className="flex items-start gap-2 text-sm text-gray-600">
                        <Check size={14} className="text-[#2CBFAE] mt-0.5 flex-shrink-0" />
                        Unlimited consumers
                      </li>
                      <li className="flex items-start gap-2 text-sm text-gray-600">
                        <Check size={14} className="text-[#2CBFAE] mt-0.5 flex-shrink-0" />
                        Up to 3 locations
                      </li>
                      <li className="flex items-start gap-2 text-sm text-gray-600">
                        <Check size={14} className="text-[#2CBFAE] mt-0.5 flex-shrink-0" />
                        Digital QR code (POS API)
                      </li>
                      <li className="flex items-start gap-2 text-sm text-gray-600">
                        <Check size={14} className="text-[#2CBFAE] mt-0.5 flex-shrink-0" />
                        Campaigns management
                      </li>
                    </ul>
                  </label>

                  {/* Scale Plan */}
                  <label
                    className={`relative flex flex-col p-6 border-2 rounded-2xl cursor-pointer transition-all ${
                      formData.plan === "premium"
                        ? "border-[#F5B453] bg-[#F5B453]/5"
                        : "border-gray-200 hover:border-gray-300"
                    }`}
                  >
                    <input
                      type="radio"
                      name="plan"
                      value="premium"
                      checked={formData.plan === "premium"}
                      onChange={(e) => setFormData({ ...formData, plan: e.target.value })}
                      className="sr-only"
                    />
                    <div className="flex items-start justify-between mb-4">
                      <div>
                        <h3 className="text-xl text-[#1a1a1a] mb-1">Scale</h3>
                        <p className="text-xs text-gray-500">Full insights & analytics</p>
                      </div>
                      {formData.plan === "premium" && (
                        <div className="w-6 h-6 rounded-full bg-[#F5B453] flex items-center justify-center">
                          <Check size={14} className="text-white" strokeWidth={3} />
                        </div>
                      )}
                    </div>
                    <div className="mb-4">
                      <div className="text-3xl text-[#1a1a1a] mb-1">
                        €129<span className="text-base text-gray-500">/mo</span>
                      </div>
                    </div>
                    <ul className="space-y-2 mb-4 flex-1">
                      <li className="flex items-start gap-2 text-sm text-gray-600">
                        <Check size={14} className="text-[#F5B453] mt-0.5 flex-shrink-0" />
                        Everything in Growth, plus:
                      </li>
                      <li className="flex items-start gap-2 text-sm text-gray-600">
                        <Check size={14} className="text-[#F5B453] mt-0.5 flex-shrink-0" />
                        Multi-location
                      </li>
                      <li className="flex items-start gap-2 text-sm text-gray-600">
                        <Check size={14} className="text-[#F5B453] mt-0.5 flex-shrink-0" />
                        AI Insights
                      </li>
                      <li className="flex items-start gap-2 text-sm text-gray-600">
                        <Check size={14} className="text-[#F5B453] mt-0.5 flex-shrink-0" />
                        Benchmark dashboard
                      </li>
                      <li className="flex items-start gap-2 text-sm text-gray-600">
                        <Check size={14} className="text-[#F5B453] mt-0.5 flex-shrink-0" />
                        Dedicated account manager
                      </li>
                    </ul>
                  </label>
                </div>
                <p className="text-sm text-gray-500 text-center">You can change plans anytime.</p>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Navigation Buttons */}
          <div className="flex items-center justify-between mt-8">
            <motion.button
              type="button"
              onClick={handlePrevious}
              disabled={activeSection === 1}
              whileHover={{ scale: activeSection > 1 ? 1.02 : 1 }}
              whileTap={{ scale: activeSection > 1 ? 0.98 : 1 }}
              className={`px-8 py-3 border-2 transition-all duration-300 rounded-xl inline-flex items-center gap-2 ${
                activeSection === 1
                  ? "border-gray-200 text-gray-400 cursor-not-allowed"
                  : "border-gray-300 text-[#1a1a1a] hover:border-[#2CBFAE] hover:text-[#2CBFAE]"
              }`}
            >
              <ArrowLeft size={18} />
              Previous
            </motion.button>

            {activeSection <= 5 ? (
              <motion.button
                type="button"
                onClick={handleNext}
                disabled={!canGoNext()}
                whileHover={{ scale: canGoNext() ? 1.02 : 1 }}
                whileTap={{ scale: canGoNext() ? 0.98 : 1 }}
                className={`px-8 py-3 transition-all duration-300 rounded-xl inline-flex items-center gap-2 ${
                  canGoNext()
                    ? "bg-[#2CBFAE] text-white hover:bg-[#24a89a]"
                    : "bg-gray-200 text-gray-400 cursor-not-allowed"
                }`}
              >
                Next
                <ArrowRight size={18} />
              </motion.button>
            ) : (
              <motion.button
                type="submit"
                disabled={!isSection1Complete || !isSection2Complete || !isSection3Complete || !isSection4Complete || !isSection5Complete}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className={`px-12 py-3 transition-all duration-300 rounded-xl inline-flex items-center gap-2 shadow-xl ${
                  isSection1Complete && isSection2Complete && isSection3Complete && isSection4Complete && isSection5Complete
                    ? "bg-[#1a1a1a] text-white hover:bg-[#2CBFAE]"
                    : "bg-gray-200 text-gray-400 cursor-not-allowed"
                }`}
              >
                Create my account
                <ArrowRight size={20} />
              </motion.button>
            )}
          </div>
        </form>
      </div>
    </div>
  );
}