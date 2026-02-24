import { Button } from "@/components/ui/button";
import { Heart, Sparkles, MessageCircle } from "lucide-react";
import aboutImage from "@/assets/about-workspace.jpg";
import product3 from "@/assets/product-3.jpg";
import product5 from "@/assets/product-5.jpg";

const About = () => (
  <main className="pt-20">
    {/* Hero */}
    <section className="relative min-h-[50vh] flex items-center overflow-hidden">
      <img src={aboutImage} alt="Our handmade flower crafting workspace" className="absolute inset-0 w-full h-full object-cover" />
      <div className="absolute inset-0 gradient-hero" />
      <div className="container-main relative z-10 py-16 text-center">
        <h1 className="font-heading text-4xl md:text-5xl lg:text-6xl font-bold mb-4">Our Handmade Passion</h1>
        <p className="text-muted-foreground max-w-xl mx-auto text-base md:text-lg">
          Every petal tells a story of patience, creativity, and love.
        </p>
      </div>
    </section>

    {/* Story */}
    <section className="section-padding bg-background">
      <div className="container-main grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
        <div>
          <Heart className="mb-4 text-foreground" size={28} />
          <h2 className="font-heading text-3xl font-bold mb-3">Crafted in Pitabeddara, Matara</h2>
          <p className="text-muted-foreground leading-relaxed mb-4">
            At K &amp; M Petal Dreams, every petal is twisted with patience and love in the heart of Pitabeddara, Matara, Sri Lanka. What started as a small passion project has blossomed into a dreamy collection loved by girls, couples, and gift-givers across the island.
          </p>
          <p className="text-muted-foreground leading-relaxed mb-6">
            We believe handmade creations carry a warmth that mass-produced items can never replicate. Thank you for choosing handmade — for supporting small dreams, one flower at a time. 🌸
          </p>
          <a href="https://wa.me/94705253198" target="_blank" rel="noopener noreferrer">
            <Button variant="whatsapp" size="lg"><MessageCircle size={16} /> Say Hello</Button>
          </a>
        </div>
        <div className="grid grid-cols-2 gap-5">
          <img src={product3} alt="Rose blush bouquet" className="rounded-2xl shadow-[0_10px_40px_hsl(var(--blush)_/_0.4)] hover:shadow-[0_15px_60px_hsl(var(--blush)_/_0.6)] w-full aspect-[3/4] object-cover transition-all duration-300" loading="lazy" />
          <img src={product5} alt="Pastel tulip vase" className="rounded-2xl shadow-[0_10px_40px_hsl(var(--blush)_/_0.4)] hover:shadow-[0_15px_60px_hsl(var(--blush)_/_0.6)] w-full aspect-[3/4] object-cover transition-all duration-300 mt-12" loading="lazy" />
        </div>
      </div>
    </section>

    {/* Mission */}
    <section className="section-padding gradient-blush">
      <div className="container-main text-center max-w-2xl">
        <Sparkles className="mx-auto mb-4 text-foreground" size={32} />
        <h2 className="font-heading text-3xl font-bold mb-3">Our Mission</h2>
        <p className="text-muted-foreground leading-relaxed text-lg">
          "Cute, dreamy designs for your special moments. We pour love into every twist and turn so your gifts bloom with meaning. Thank you for choosing handmade." 💕
        </p>
      </div>
    </section>
  </main>
);

export default About;
