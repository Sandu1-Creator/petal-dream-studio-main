import { useState } from "react";
import ProductCard from "@/components/ProductCard";
import { products } from "@/data/products";
import { Gift } from "lucide-react";

const categories = ["All", "Gift Sets", "Flower Pots", "Custom Orders"];

const Shop = () => {
  const [activeCategory, setActiveCategory] = useState("All");

  const filtered = activeCategory === "All"
    ? products
    : activeCategory === "Custom Orders"
    ? products.filter((p) => p.customizable)
    : products.filter((p) => p.category === activeCategory);

  return (
    <main className="pt-20">
      {/* Hero */}
      <section className="gradient-blush section-padding text-center">
        <h1 className="font-heading text-4xl md:text-5xl font-bold mb-2">Our Shop</h1>
        <p className="text-muted-foreground max-w-md mx-auto">Browse our handmade collection — each piece crafted with love and care. 🌸</p>
      </section>

      <section className="section-padding bg-background">
        <div className="container-main">
          <div className="flex flex-col md:flex-row gap-6">
            {/* Sidebar */}
            <aside className="md:w-64 shrink-0">
              <h3 className="font-heading text-lg font-semibold mb-4">Categories</h3>
              <ul className="space-y-2">
                {categories.map((cat) => (
                  <li key={cat}>
                    <button
                      onClick={() => setActiveCategory(cat)}
                      className={`w-full text-left px-4 py-2.5 rounded-xl text-sm font-body transition-all duration-200 ${
                        activeCategory === cat
                          ? "bg-primary font-medium"
                          : "hover:bg-primary/50 text-muted-foreground"
                      }`}
                    >
                      {cat}
                    </button>
                  </li>
                ))}
              </ul>

              <div className="mt-8 p-5 rounded-2xl bg-accent/40">
                <Gift size={24} className="mb-2 text-foreground" />
                <p className="font-heading font-semibold text-sm mb-1">Special Offer</p>
                <p className="text-xs text-muted-foreground">Free flower pot on orders over Rs. 1,500! 🎁</p>
              </div>
            </aside>

            {/* Grid */}
            <div className="flex-1">
              <p className="text-sm text-muted-foreground mb-5">{filtered.length} products</p>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
                {filtered.map((p) => (
                  <ProductCard key={p.id} product={p} />
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
};

export default Shop;
