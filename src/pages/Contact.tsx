import { useState } from "react";
import { Button } from "@/components/ui/button";
import { MessageCircle, Mail, MapPin, Truck, CreditCard, Phone } from "lucide-react";

const Contact = () => {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // In production, integrate EmailJS or backend
    setSubmitted(true);
  };

  return (
    <main className="pt-20">
      {/* Hero */}
      <section className="gradient-blush section-padding text-center">
        <h1 className="font-heading text-4xl md:text-5xl font-bold mb-2">Get in Touch</h1>
        <p className="text-muted-foreground max-w-md mx-auto">We'd love to hear from you! Drop a message or reach out on WhatsApp. 💌</p>
      </section>

      <section className="section-padding bg-background">
        <div className="container-main grid grid-cols-1 md:grid-cols-2 gap-10">
          {/* Form */}
          <div>
            <h2 className="font-heading text-2xl font-bold mb-5">Send Us a Message</h2>
            {submitted ? (
              <div className="card-dreamy p-8 text-center">
                <p className="font-heading text-xl font-semibold mb-2">Thank you! 🌸</p>
                <p className="text-muted-foreground text-sm">We'll get back to you soon. In the meantime, feel free to WhatsApp us!</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <div>
                  <label className="block text-sm font-medium mb-1.5">Your Name</label>
                  <input
                    type="text"
                    required
                    maxLength={100}
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl border border-border bg-background text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-ring transition-all"
                    placeholder="Enter your name"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-1.5">Email</label>
                  <input
                    type="email"
                    required
                    maxLength={255}
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl border border-border bg-background text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-ring transition-all"
                    placeholder="you@email.com"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-1.5">Message</label>
                  <textarea
                    required
                    maxLength={1000}
                    rows={5}
                    value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl border border-border bg-background text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-ring transition-all resize-none"
                    placeholder="Tell us about your dream flowers..."
                  />
                </div>
                <Button type="submit" variant="hero" size="lg" className="w-full">Send Message</Button>
              </form>
            )}
          </div>

          {/* Info */}
          <div className="space-y-6">
            <div>
              <h2 className="font-heading text-2xl font-bold mb-5">Quick Contact</h2>
              <div className="space-y-4">
                <a
                  href="https://wa.me/94705253198"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block"
                >
                  <Button variant="whatsapp" size="lg" className="w-full"><MessageCircle size={18} /> Order via WhatsApp</Button>
                </a>

                <div className="flex items-start gap-3 text-sm">
                  <Phone size={18} className="mt-0.5 shrink-0 text-foreground" />
                  <span className="text-muted-foreground">070 5253198</span>
                </div>
                <div className="flex items-start gap-3 text-sm">
                  <Mail size={18} className="mt-0.5 shrink-0 text-foreground" />
                  <span className="text-muted-foreground">kmpetaldreams@gmail.com</span>
                </div>
                <div className="flex items-start gap-3 text-sm">
                  <MapPin size={18} className="mt-0.5 shrink-0 text-foreground" />
                  <span className="text-muted-foreground">Pitabeddara, Matara, Sri Lanka</span>
                </div>
              </div>
            </div>

            <div className="card-dreamy p-6">
              <h3 className="font-heading text-lg font-semibold mb-3">Delivery &amp; Payment</h3>
              <ul className="space-y-3 text-sm text-muted-foreground">
                <li className="flex items-center gap-2"><Truck size={16} className="text-foreground" /> Island-wide delivery across Sri Lanka</li>
                <li className="flex items-center gap-2"><CreditCard size={16} className="text-foreground" /> Cash on Delivery (COD)</li>
                <li className="flex items-center gap-2"><CreditCard size={16} className="text-foreground" /> Bank Transfer accepted</li>
              </ul>
            </div>

            {/* Map */}
            <div className="rounded-2xl overflow-hidden shadow-[var(--shadow-card)]">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d15900.0!2d80.4!3d6.2!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3ae3e2b1c7d3e1d1%3A0x1234567890!2sPitabeddara%2C%20Sri%20Lanka!5e0!3m2!1sen!2slk!4v1"
                width="100%"
                height="300"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="K & M Petal Dreams location"
              />
            </div>
          </div>
        </div>
      </section>
    </main>
  );
};

export default Contact;
