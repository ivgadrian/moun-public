import { useState } from "react";
import { Header } from "./components/header";
import { Footer } from "./components/footer";
import { HomePage } from "./components/home-page";
import { MerchantsPage } from "./components/merchants-page";
import { ConsumersPage } from "./components/consumers-page";
import { BrandsPage } from "./components/brands-page";
import { JoinProgramPage } from "./components/join-program-page-new";
import { PartnerNetworkPage } from "./components/partner-network-page";
import { PricingPage } from "./components/pricing-page";
import { ContactPage } from "./components/contact-page";

export default function App() {
  const [currentPage, setCurrentPage] = useState<string>("home");

  const handleNavigate = (page: string) => {
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: "instant" });
  };

  return (
    <div className="min-h-screen bg-white">
      <Header currentPage={currentPage} onNavigate={handleNavigate} />
      
      <main>
        {currentPage === "home" && <HomePage onNavigate={handleNavigate} />}
        {currentPage === "merchants" && <MerchantsPage onNavigate={handleNavigate} />}
        {currentPage === "consumers" && <ConsumersPage onNavigate={handleNavigate} />}
        {currentPage === "brands" && <BrandsPage onNavigate={handleNavigate} />}
        {currentPage === "join-program" && <JoinProgramPage onNavigate={handleNavigate} />}
        {currentPage === "partner-network" && <PartnerNetworkPage onNavigate={handleNavigate} />}
        {currentPage === "pricing" && <PricingPage onNavigate={handleNavigate} />}
        {currentPage === "contact" && <ContactPage onNavigate={handleNavigate} />}
      </main>

      <Footer onNavigate={handleNavigate} />
    </div>
  );
}