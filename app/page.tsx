import Hero from "@/components/Hero";
import TrustBar from "@/components/TrustBar";
import ShopByCategory from "@/components/ShopByCategory";
import EventBanner from "@/components/EventBanner";
import BestSellers from "@/components/BestSellers";
import ProductGrid from "@/components/ProductGrid";

export default function HomePage() {
  return (
    <div className="space-y-14 pb-20">
      {/* 1. Hero banner */}
      <Hero />

      {/* 2. Trust bar */}
      <TrustBar />

      {/* 3. Shop by Category tiles */}
      <ShopByCategory />

      {/* 4. Event / Tournament banner */}
      <EventBanner />

      {/* 5. Best sellers horizontal row */}
      <BestSellers />

      {/* 6. Section break */}
      <div className="max-w-8xl mx-auto px-4 md:px-8">
        <div className="amber-divider" />
      </div>

      {/* 7. Full product grid */}
      <ProductGrid />
    </div>
  );
}
