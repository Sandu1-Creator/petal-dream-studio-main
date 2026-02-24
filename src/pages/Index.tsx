import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { MessageCircle, Gift, Palette, ChevronRight, Star } from "lucide-react";
import heroImage from "@/assets/hero-flowers.jpg";
import ProductCard from "@/components/ProductCard";
import { products } from "@/data/products";

const testimonials = [
  { name: "Sarah", text: "Absolutely dreamy! The perfect gift for my best friend's birthday. She loved every petal! 💕" },
  { name: "Amaya", text: "So cute and delicate! Much better than real flowers because they last forever. 🌸" },
  { name: "Nethmi", text: "Ordered a custom bouquet and it was beyond beautiful. True craftsmanship with love!" },
  { name: "Kavindi", text: "The sunflower set made my room look like a Pinterest board! Obsessed! 🌻" },
];

const Index = () => {
  return (
    <main>
      {/* Hero */}
      <section className="relative min-h-[80vh] flex items-center overflow-hidden">
        <div className="absolute inset-0">
          <img src={heroImage} alt="Beautiful handmade pipe cleaner flowers in pastel colors" className="w-full h-full object-cover" />
          <div className="absolute inset-0 gradient-hero" />
        </div>
        <div className="container-main relative z-10 py-16 md:py-24">
          <div className="max-w-2xl">
            <p className="font-body text-sm font-medium tracking-widest uppercase text-muted-foreground mb-4 animate-fade-up">
              Handmade with love 🌸
            </p>
            <h1 className="font-heading text-4xl md:text-6xl lg:text-7xl font-bold leading-tight mb-6 animate-fade-up-delay-1">
              Everlasting Blooms for Life’s Softest Moments
            </h1>
            <p className="font-body text-base md:text-lg text-muted-foreground leading-relaxed mb-8 max-w-lg animate-fade-up-delay-2">
              Unique, custom-made pipe cleaner floral arrangements delivered right to your door. The perfect gift for someone who deserves something truly special.
            </p>
            <div className="flex flex-wrap gap-4 animate-fade-up-delay-2">
              <Link to="/shop">
                <Button variant="outline" size="lg" className="border-pink-300 text-pink-500 hover:bg-pink-50 bg-transparent transition-all">Shop Now <ChevronRight size={18} className="ml-2"/></Button>
              </Link>
              <a href="https://wa.me/94705253198" target="_blank" rel="noopener noreferrer">
                <Button variant="whatsapp" size="lg"><MessageCircle size={18} color="#3BA424"/> Order via WhatsApp</Button>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="section-padding bg-background">
        <div className="container-main">
          <div className="text-center mb-8">
            <h2 className="font-heading text-3xl md:text-4xl font-bold mb-3">Our Dreamy Collection</h2>
            <p className="text-muted-foreground max-w-md mx-auto">Each flower is handcrafted with patience and love. Find your perfect petal dream.</p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {products.slice(0, 3).map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
          <div className="text-center mt-8">
            <Link to="/shop">
              <Button variant="outline" size="lg">View All Products <ChevronRight size={16} /></Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Special Offer Banner */}
      <section className="gradient-blush section-padding">
        <div className="container-main text-center">
          <Gift className="mx-auto mb-4 text-foreground" size={40} />
          <h2 className="font-heading text-2xl md:text-3xl font-bold mb-3">
            Free Flower Pot on Orders Over Rs. 1,500! 🎁
          </h2>
          <p className="text-muted-foreground mb-6 max-w-md mx-auto">
            Treat yourself or a loved one — every big order comes with a handmade bonus gift.
          </p>
          <Link to="/shop">
            <Button variant="hero" size="lg">Shop &amp; Save</Button>
          </Link>
        </div>
      </section>

      {/* Customization */}
      <section className="section-padding bg-background">
        <div className="container-main grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
          <div>
            <Palette className="mb-4 text-foreground" size={32} />
            <h2 className="font-heading text-3xl md:text-4xl font-bold mb-3">Personalize Your Petal Dreams</h2>
            <p className="text-muted-foreground leading-relaxed mb-6">
              Dream it, we'll craft it! Choose custom colors, flower types, and arrangements. Perfect for weddings, birthdays, anniversaries, or just because. 💐
            </p>
            <a href="https://wa.me/94705253198?text=Hi!%20I'd%20like%20to%20discuss%20a%20custom%20order" target="_blank" rel="noopener noreferrer">
              <Button variant="whatsapp" size="lg"><MessageCircle size={16} /> Chat About Custom Orders</Button>
            </a>
          </div>
          <div className="grid grid-cols-2 gap-5">
            {products.slice(0, 4).map((p) => (
              <div key={p.id} className="group rounded-2xl overflow-hidden shadow-[var(--shadow-card)] hover:shadow-[0_10px_40px_hsl(var(--blush)_/_0.4)] transition-all product-image-container product-image-hover">
                <div className="aspect-[3/4] overflow-hidden">
                  <img src={p.image} alt={p.name} className="product-image" loading="lazy" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="section-padding bg-accent/40">
        <div className="container-main">
          <h2 className="font-heading text-3xl md:text-4xl font-bold text-center mb-8">What Our Dreamers Say</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {testimonials.map((t, i) => (
              <div key={i} className="card-dreamy p-6">
                <div className="flex gap-1 mb-3 text-foreground">
                  {[...Array(5)].map((_, j) => <Star key={j} size={14} fill="currentColor" />)}
                </div>
                <p className="text-sm text-muted-foreground italic leading-relaxed mb-4">"{t.text}"</p>
                <p className="font-body font-semibold text-sm">— {t.name}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Instagram Preview */}
      <section className="section-padding bg-background">
        <div className="container-main text-center">
          <h2 className="font-heading text-3xl md:text-4xl font-bold mb-3">Follow Our Journey</h2>
          <p className="text-muted-foreground mb-6">@KMCraft on Facebook &amp; TikTok</p>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-5">
            {products.map((p) => (
              <div key={p.id} className="rounded-xl overflow-hidden aspect-[3/4] group cursor-pointer shadow-[var(--shadow-card)] hover:shadow-[0_10px_40px_hsl(var(--blush)_/_0.4)] transition-all product-image-container product-image-hover">
                <img src={p.image} alt={p.name} className="product-image" loading="lazy" />
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
};

export default Index;
