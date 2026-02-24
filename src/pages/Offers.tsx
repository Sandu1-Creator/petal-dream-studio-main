import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Gift, Percent, Sparkles, ChevronRight } from "lucide-react";
import product1 from "@/assets/product-1.jpg";
import product4 from "@/assets/product-4.jpg";
import product6 from "@/assets/product-6.jpg";

const offers = [
  {
    title: "20% Off Gift Sets",
    desc: "Surprise someone special with our curated gift bouquets — now at a dreamy discount!",
    image: product1,
    badge: "20% OFF",
  },
  {
    title: "Free Flower Pot on Orders > Rs. 1,500",
    desc: "Order over Rs. 1,500 and receive a handmade flower pot absolutely free. 🎁",
    image: product4,
    badge: "FREE GIFT",
  },
  {
    title: "Seasonal Valentine's Collection",
    desc: "Limited edition heart-shaped arrangements and romantic bouquets crafted for love. 💕",
    image: product6,
    badge: "LIMITED",
  },
];

const Offers = () => (
  <main className="pt-20">
    <section className="gradient-blush section-padding text-center">
      <Sparkles className="mx-auto mb-4 text-foreground" size={36} />
      <h1 className="font-heading text-4xl md:text-5xl font-bold mb-2">Special Offers &amp; Seasonal Magic</h1>
      <p className="text-muted-foreground max-w-md mx-auto">Don't miss our latest deals — handmade happiness at dreamy prices. 🌸</p>
    </section>

    <section className="section-padding bg-background">
      <div className="container-main grid grid-cols-1 md:grid-cols-3 gap-6">
        {offers.map((o, i) => (
          <div key={i} className="card-dreamy overflow-hidden group h-full flex flex-col image-shadow-spotlight">
            <div className="relative aspect-[3/4] overflow-hidden flex-shrink-0 product-image-container product-image-hover">
              <img src={o.image} alt={o.title} className="product-image" loading="lazy" />
              <span className="absolute top-4 left-4 bg-primary text-primary-foreground text-xs font-semibold font-body px-3 py-1 rounded-full">
                {o.badge}
              </span>
            </div>
            <div className="p-5 flex-grow flex flex-col justify-between">
              <div>
                <h3 className="font-heading text-lg font-bold mb-2">{o.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{o.desc}</p>
              </div>
              <Link to="/shop" className="mt-4">
                <Button variant="outline" size="sm" className="w-full">Shop Now <ChevronRight size={14} /></Button>
              </Link>
            </div>
          </div>
        ))}
      </div>
    </section>

    {/* Extra CTA */}
    <section className="section-padding bg-accent/40 text-center">
      <div className="container-main">
        <Gift className="mx-auto mb-4 text-foreground" size={40} />
        <h2 className="font-heading text-2xl md:text-3xl font-bold mb-3">Want a Custom Deal?</h2>
        <p className="text-muted-foreground max-w-md mx-auto mb-6">
          Bulk orders, event decorations, or special requests — we love making dreams come true!
        </p>
        <a href="https://wa.me/94705253198?text=Hi!%20I'd%20like%20to%20discuss%20a%20special%20offer" target="_blank" rel="noopener noreferrer">
          <Button variant="whatsapp" size="lg">Chat on WhatsApp</Button>
        </a>
      </div>
    </section>
  </main>
);

export default Offers;
