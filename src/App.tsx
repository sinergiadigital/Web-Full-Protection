import { Header } from "./components/Header";
import { HeroSection } from "./components/HeroSection";
import { ImageGallery } from "./components/ImageGallery";
import { FeaturedProducts } from "./components/FeaturedProducts";
import { ProductVerticals } from "./components/ProductVerticals";
import { Academy } from "./components/Academy";
import { Footer } from "./components/Footer";

export default function App() {
  return (
    <div className="min-h-screen bg-white">
      <Header />
      <main>
        <HeroSection />
        <ImageGallery />
        <FeaturedProducts />
        <ProductVerticals />
        <Academy />
      </main>
      <Footer />
    </div>
  );
}
