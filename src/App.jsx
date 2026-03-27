import Header from "./components/Header";
import Hero from "./components/Hero";
import About from "./components/About";
import MenuSection from "./components/MenuSection";
import DeliveryInfo from "./components/DeliveryInfo";
import CTASection from "./components/CTASection";
import Footer from "./components/Footer";
import WhatsAppFloat from "./components/WhatsAppFloat";

export default function App() {
  return (
    <div className="overflow-x-hidden">
      <Header />
      <main>
        <Hero />
        <About />
        <MenuSection />
        <DeliveryInfo />
        <CTASection />
      </main>
      <Footer />
      <WhatsAppFloat />
    </div>
  );
}