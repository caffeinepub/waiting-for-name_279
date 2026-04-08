import { Layout } from "@/components/Layout";
import { Button } from "@/components/ui/button";
import { Link } from "@tanstack/react-router";
import { Instagram, Mail } from "lucide-react";

const values = [
  {
    title: "AUTHENTICITY",
    desc: "No hype, no fast fashion. Every piece is crafted with intention and worn with pride.",
  },
  {
    title: "URBAN ROOTS",
    desc: "Born from the streets of India, our designs channel raw city energy into wearable art.",
  },
  {
    title: "QUALITY FIRST",
    desc: "Premium fabrics, solid stitching, and details that outlast the trends.",
  },
];

export default function About() {
  return (
    <Layout>
      {/* Hero */}
      <section className="bg-card border-b border-border py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          <p className="font-display text-xs font-bold tracking-[0.3em] uppercase text-accent mb-4">
            Est. 2022
          </p>
          <h1
            className="font-display font-black uppercase text-foreground leading-tight tracking-tight mb-6"
            style={{ fontSize: "clamp(2.5rem, 6vw, 5rem)" }}
          >
            WE ARE
            <br />
            <span className="text-accent">ROCHER SNB</span>
          </h1>
          <p className="font-body text-muted-foreground text-xl max-w-2xl leading-relaxed">
            A streetwear brand built for those who refuse to blend in. We make
            oversized baggy pants, bold gym tshirts, and urban streetwear that
            turns the city into your runway.
          </p>
        </div>
      </section>

      {/* Story */}
      <section className="bg-background py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto grid md:grid-cols-2 gap-12 items-center">
          <div>
            <p className="font-display text-xs font-bold tracking-[0.3em] uppercase text-accent mb-4">
              Our Story
            </p>
            <h2 className="font-display font-black uppercase text-foreground text-3xl tracking-tight mb-6">
              FROM THE STREETS,
              <br />
              FOR THE STREETS
            </h2>
            <p className="font-body text-muted-foreground leading-relaxed mb-4">
              Rocher SNB started as a vision — to create streetwear that
              actually fits the urban Indian lifestyle. We were tired of
              clothing that didn't carry the same energy as the culture we lived
              in. So we built our own.
            </p>
            <p className="font-body text-muted-foreground leading-relaxed">
              Every drop is designed with a purpose: oversized baggy cargo pants
              for the ones who walk heavy, gym tshirts with raw graphic prints
              for those who grind hard, and streetwear pieces that blur the line
              between the gym and the block. This is Rocher SNB.
            </p>
          </div>
          <div className="aspect-[4/5] rounded-sm overflow-hidden border border-border">
            <img
              src="https://picsum.photos/seed/rocherabout/500/625"
              alt="Rocher SNB — Urban Streetwear Brand"
              className="w-full h-full object-cover"
              loading="lazy"
            />
          </div>
        </div>
      </section>

      {/* Mission */}
      <section className="bg-muted/30 border-y border-border py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto text-center mb-14">
          <p className="font-display text-xs font-bold tracking-[0.3em] uppercase text-accent mb-4">
            Mission
          </p>
          <h2 className="font-display font-black uppercase text-foreground text-3xl tracking-tight mb-4">
            DRESSED TO DISRUPT
          </h2>
          <p className="font-body text-muted-foreground text-lg max-w-xl mx-auto">
            Our mission is to make streetwear accessible, authentic, and
            distinctly Indian — without compromising on style, quality, or
            attitude.
          </p>
        </div>
        <div className="max-w-4xl mx-auto grid md:grid-cols-3 gap-6">
          {values.map((v) => (
            <div
              key={v.title}
              className="bg-card border border-border rounded-sm p-6 hover:border-accent transition-smooth"
            >
              <div className="w-8 h-0.5 bg-accent mb-4" />
              <h3 className="font-display font-black uppercase text-foreground text-sm tracking-widest mb-2">
                {v.title}
              </h3>
              <p className="font-body text-muted-foreground text-sm leading-relaxed">
                {v.desc}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Contact */}
      <section
        className="bg-background py-20 px-4 sm:px-6 lg:px-8"
        id="contact"
      >
        <div className="max-w-2xl mx-auto text-center">
          <p className="font-display text-xs font-bold tracking-[0.3em] uppercase text-accent mb-4">
            Get In Touch
          </p>
          <h2 className="font-display font-black uppercase text-foreground text-3xl tracking-tight mb-4">
            REACH OUT
          </h2>
          <p className="font-body text-muted-foreground mb-8">
            For collaborations, wholesale enquiries, or just to connect — we're
            always listening.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <a
              href="mailto:contact@rochersnb.com"
              className="flex items-center gap-2 font-display text-sm font-bold uppercase tracking-widest text-foreground hover:text-accent transition-colors duration-200"
              data-ocid="contact-email"
            >
              <Mail className="w-4 h-4" /> contact@rochersnb.com
            </a>
            <a
              href="https://instagram.com/rochersnb"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 font-display text-sm font-bold uppercase tracking-widest text-foreground hover:text-accent transition-colors duration-200"
              data-ocid="contact-instagram"
            >
              <Instagram className="w-4 h-4" /> @rochersnb
            </a>
          </div>
          <div className="mt-10">
            <Link to="/shop" data-ocid="about-shop-cta">
              <Button className="font-display font-black uppercase tracking-widest text-sm px-8 py-3 h-auto bg-accent text-background hover:bg-accent/90 neon-glow transition-smooth">
                SHOP THE COLLECTION
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </Layout>
  );
}
