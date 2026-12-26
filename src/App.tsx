import { Header } from "./components/Header";
import { Hero } from "./components/Hero";
import { Services } from "./components/Services";
import { AreaTrust } from "./components/AreaTrust";
import { EstimateForm } from "./components/EstimateForm";
import { Footer } from "./components/Footer";
import { MobileCallBar } from "./components/MobileCallBar";

export default function App() {
  return (
    <div className="site-shell">
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <Header />
      <main id="main">
        <Hero />
        <Services />
        <AreaTrust />
        <EstimateForm />
      </main>
      <Footer />
      <MobileCallBar />
    </div>
  );
}
