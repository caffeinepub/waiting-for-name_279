import { Layout } from "@/components/Layout";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Link } from "@tanstack/react-router";
import { ArrowRight, ChevronRight } from "lucide-react";

const collections = [
  {
    id: "baggy-pants",
    name: "Baggy Pants",
    headline: "BAGGY CARGO PANTS",
    description:
      "Wide-leg oversized cargo pants built for the streets. Multiple pockets, relaxed fit, premium streetwear construction.",
    filter: "Baggy Pants",
    accent: "Signature Drop",
    img: "https://picsum.photos/seed/baggycargo/600/700",
  },
  {
    id: "gym-tshirts",
    name: "Gym Tshirts",
    headline: "GYM TRAINING TSHIRTS",
    description:
      "High-performance gym tshirts with urban graphic prints. Moisture-wicking fabric meets streetwear aesthetics.",
    filter: "Gym Tshirts",
    accent: "Best Seller",
    img: "https://picsum.photos/seed/gymtshirt/600/700",
  },
  {
    id: "streetwear",
    name: "Streetwear",
    headline: "URBAN STREETWEAR",
    description:
      "Hoodies, tees, and outerwear for those who move through the city with purpose. Raw, bold, unfiltered.",
    filter: "Streetwear",
    accent: "New Season",
    img: "https://picsum.photos/seed/urbanstreet/600/700",
  },
];

const featuredItems = [
  {
    name: "ROCHER CARGO PANTS // BLACK",
    price: "₹2,499",
    img: "https://picsum.photos/seed/cargo1/300/340",
  },
  {
    name: "GRAFFITI TEE // WHITE",
    price: "₹1,299",
    img: "https://picsum.photos/seed/grafftee1/300/340",
  },
  {
    name: "GRAFFITI TEE // BLACK",
    price: "₹1,299",
    img: "https://picsum.photos/seed/grafftee2/300/340",
  },
  {
    name: "STREETWEAR HOODIE // BLACK",
    price: "₹2,999",
    img: "https://picsum.photos/seed/hoodie1/300/340",
  },
];

export default function Home() {
  return (
    <Layout>
      {/* Hero */}
      <section
        className="relative w-full overflow-hidden"
        style={{ minHeight: "88vh" }}
        aria-label="Hero — Rocher SNB Featured Collection"
      >
        <div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{
            backgroundImage:
              "url('/assets/generated/hero-streetwear.dim_1200x700.jpg')",
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-r from-background via-background/80 to-transparent" />
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col justify-center h-full py-24">
          <p className="font-display text-xs font-bold tracking-[0.3em] uppercase text-accent mb-4">
            Featured Collection
          </p>
          <h1
            className="font-display font-black uppercase text-foreground leading-none tracking-tight"
            style={{ fontSize: "clamp(2.8rem, 7vw, 6rem)" }}
          >
            {"URBAN ARSENAL //"}
            <br />
            <span className="text-accent">SHAPING</span>
            <br />
            STREET CULTURE
          </h1>
          <p className="mt-6 font-body text-muted-foreground text-lg max-w-md">
            Premium streetwear, baggy cargo pants, and gym tshirts crafted for
            the urban generation.
          </p>
          <div className="mt-8 flex flex-wrap gap-4">
            <Link to="/shop" data-ocid="hero-shop-btn">
              <Button className="font-display font-black uppercase tracking-widest text-sm px-8 py-3 h-auto bg-accent text-background hover:bg-accent/90 neon-glow transition-smooth">
                SHOP THE COLLECTION
              </Button>
            </Link>
            <Link to="/about" data-ocid="hero-about-btn">
              <Button
                variant="outline"
                className="font-display font-bold uppercase tracking-widest text-sm px-8 py-3 h-auto border-foreground/30 text-foreground hover:border-accent hover:text-accent transition-smooth"
              >
                OUR STORY <ChevronRight className="w-4 h-4 ml-1" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Collections */}
      <section
        className="bg-muted/30 py-20 px-4 sm:px-6 lg:px-8"
        aria-labelledby="collections-heading"
      >
        <div className="max-w-7xl mx-auto">
          <div className="flex items-end justify-between mb-10">
            <div>
              <p className="font-display text-xs font-bold tracking-[0.3em] uppercase text-accent mb-2">
                Shop By Category
              </p>
              <h2
                id="collections-heading"
                className="font-display font-black uppercase text-foreground text-4xl tracking-tight"
              >
                COLLECTIONS
              </h2>
            </div>
            <Link
              to="/shop"
              className="hidden sm:flex items-center gap-2 text-muted-foreground hover:text-accent transition-colors duration-200 font-display text-xs font-bold uppercase tracking-widest"
            >
              View All <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {collections.map((col) => (
              <Link
                key={col.id}
                to="/shop"
                data-ocid={`collection-card-${col.id}`}
                className="group relative overflow-hidden rounded-sm bg-card border border-border hover:border-accent transition-smooth block"
              >
                <div className="aspect-[3/4] overflow-hidden">
                  <img
                    src={col.img}
                    alt={col.name}
                    className="w-full h-full object-cover transition-smooth group-hover:scale-105"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-background/90 via-background/30 to-transparent" />
                </div>
                <div className="absolute inset-x-0 bottom-0 p-5">
                  <Badge className="mb-2 font-display text-[10px] font-bold uppercase tracking-widest bg-accent text-background border-0">
                    {col.accent}
                  </Badge>
                  <h3 className="font-display font-black uppercase text-foreground text-xl tracking-tight leading-tight group-hover:text-accent transition-colors duration-200">
                    {col.headline}
                  </h3>
                  <p className="font-body text-muted-foreground text-sm mt-1 line-clamp-2">
                    {col.description}
                  </p>
                  <div className="mt-4 flex items-center gap-2 text-accent font-display text-xs font-bold uppercase tracking-widest">
                    Shop Now <ArrowRight className="w-3.5 h-3.5" />
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* New Drops */}
      <section
        className="bg-background py-20 px-4 sm:px-6 lg:px-8"
        aria-labelledby="new-drops-heading"
      >
        <div className="max-w-7xl mx-auto">
          <div className="flex items-end justify-between mb-10">
            <div>
              <p className="font-display text-xs font-bold tracking-[0.3em] uppercase text-accent mb-2">
                Just In
              </p>
              <h2
                id="new-drops-heading"
                className="font-display font-black uppercase text-foreground text-4xl tracking-tight"
              >
                NEW DROPS
              </h2>
            </div>
          </div>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            {featuredItems.map((item) => (
              <Link
                key={item.name}
                to="/shop"
                data-ocid="new-drop-card"
                className="group bg-card border border-border hover:border-accent rounded-sm overflow-hidden transition-smooth block"
              >
                <div className="aspect-square overflow-hidden">
                  <img
                    src={item.img}
                    alt={item.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-smooth"
                    loading="lazy"
                  />
                </div>
                <div className="p-3 flex items-end justify-between">
                  <p className="font-display text-xs font-bold uppercase tracking-wide text-foreground leading-tight group-hover:text-accent transition-colors duration-200 min-w-0 pr-2 truncate">
                    {item.name}
                  </p>
                  <span className="font-display font-black text-sm text-background bg-accent px-2 py-0.5 rounded-sm flex-shrink-0">
                    {item.price}
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Brand Manifesto */}
      <section
        className="bg-card border-y border-border py-20 px-4 sm:px-6 lg:px-8"
        aria-labelledby="manifesto-heading"
      >
        <div className="max-w-4xl mx-auto text-center">
          <p className="font-display text-xs font-bold tracking-[0.3em] uppercase text-accent mb-4">
            Our Ethos
          </p>
          <h2
            id="manifesto-heading"
            className="font-display font-black uppercase text-foreground leading-tight tracking-tight mb-6"
            style={{ fontSize: "clamp(2rem, 5vw, 4rem)" }}
          >
            BUILT FOR THE STREETS.{" "}
            <span className="text-accent">WORN BY THE BOLD.</span>
          </h2>
          <p className="font-body text-muted-foreground text-lg max-w-2xl mx-auto mb-8">
            Rocher SNB is not just clothing — it's armor for the urban warrior.
            From oversized baggy cargo pants to premium gym tshirts with street
            graphics, every piece is designed to make a statement.
          </p>
          <Link to="/about" data-ocid="manifesto-cta">
            <Button
              variant="outline"
              className="font-display font-black uppercase tracking-widest text-sm px-8 py-3 h-auto border-accent text-accent hover:bg-accent hover:text-background transition-smooth"
            >
              DISCOVER OUR STORY
            </Button>
          </Link>
        </div>
      </section>
    </Layout>
  );
}
