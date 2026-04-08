import { Layout } from "@/components/Layout";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { useState } from "react";
import { toast } from "sonner";

type Category = "All" | "Baggy Pants" | "Gym Tshirts" | "Streetwear";

interface Product {
  id: string;
  name: string;
  price: string;
  priceNum: number;
  category: Exclude<Category, "All">;
  img: string;
  badge?: string;
}

const products: Product[] = [
  {
    id: "p1",
    name: "Oversized Baggy Cargo Pant // Black",
    price: "₹2,499",
    priceNum: 2499,
    category: "Baggy Pants",
    img: "https://picsum.photos/seed/baggy1/400/480",
    badge: "Best Seller",
  },
  {
    id: "p2",
    name: "Wide Leg Baggy Jean // Washed",
    price: "₹2,799",
    priceNum: 2799,
    category: "Baggy Pants",
    img: "https://picsum.photos/seed/baggy2/400/480",
  },
  {
    id: "p3",
    name: "Rocher Utility Cargo Pant // Khaki",
    price: "₹2,699",
    priceNum: 2699,
    category: "Baggy Pants",
    img: "https://picsum.photos/seed/baggy3/400/480",
    badge: "New Drop",
  },
  {
    id: "p4",
    name: "Gym Training Tshirt // Oversized White",
    price: "₹1,299",
    priceNum: 1299,
    category: "Gym Tshirts",
    img: "https://picsum.photos/seed/gymtee1/400/480",
    badge: "Best Seller",
  },
  {
    id: "p5",
    name: "Graffiti Gym Tshirt // Black",
    price: "₹1,399",
    priceNum: 1399,
    category: "Gym Tshirts",
    img: "https://picsum.photos/seed/gymtee2/400/480",
  },
  {
    id: "p6",
    name: "Performance Gym Tee // Acid Wash",
    price: "₹1,499",
    priceNum: 1499,
    category: "Gym Tshirts",
    img: "https://picsum.photos/seed/gymtee3/400/480",
    badge: "New Drop",
  },
  {
    id: "p7",
    name: "Urban Streetwear Hoodie // Black",
    price: "₹2,999",
    priceNum: 2999,
    category: "Streetwear",
    img: "https://picsum.photos/seed/street1/400/480",
    badge: "Signature",
  },
  {
    id: "p8",
    name: "Rocher Graphic Tee // Street Edition",
    price: "₹1,699",
    priceNum: 1699,
    category: "Streetwear",
    img: "https://picsum.photos/seed/street2/400/480",
  },
  {
    id: "p9",
    name: "Streetwear Zip Jacket // Charcoal",
    price: "₹3,499",
    priceNum: 3499,
    category: "Streetwear",
    img: "https://picsum.photos/seed/street3/400/480",
    badge: "New Drop",
  },
];

const filters: Category[] = ["All", "Baggy Pants", "Gym Tshirts", "Streetwear"];

export default function Shop() {
  const [activeFilter, setActiveFilter] = useState<Category>("All");
  const [addedIds, setAddedIds] = useState<Set<string>>(new Set());

  const filtered =
    activeFilter === "All"
      ? products
      : products.filter((p) => p.category === activeFilter);

  function handleAddToCart(product: Product) {
    setAddedIds((prev) => new Set(prev).add(product.id));
    toast.success(`${product.name} added to cart!`);
    setTimeout(() => {
      setAddedIds((prev) => {
        const next = new Set(prev);
        next.delete(product.id);
        return next;
      });
    }, 2000);
  }

  return (
    <Layout>
      {/* Shop Header */}
      <section className="bg-card border-b border-border py-10 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <p className="font-display text-xs font-bold tracking-[0.3em] uppercase text-accent mb-2">
            Rocher SNB
          </p>
          <h1 className="font-display font-black uppercase text-foreground text-4xl tracking-tight">
            SHOP ALL
          </h1>
          <p className="font-body text-muted-foreground mt-2">
            Baggy pants, gym tshirts & streetwear — all drops in one place.
          </p>
        </div>
      </section>

      {/* Filter Bar */}
      <div
        className="bg-background border-b border-border sticky top-16 z-30 px-4 sm:px-6 lg:px-8"
        data-ocid="shop-filter-bar"
      >
        <div className="max-w-7xl mx-auto flex items-center gap-2 overflow-x-auto py-3 scrollbar-none">
          {filters.map((f) => (
            <button
              key={f}
              type="button"
              data-ocid={`filter-${f.replace(" ", "-").toLowerCase()}`}
              onClick={() => setActiveFilter(f)}
              className={`flex-shrink-0 font-display text-xs font-bold uppercase tracking-widest px-4 py-2 rounded-sm border transition-smooth ${
                activeFilter === f
                  ? "bg-accent text-background border-accent"
                  : "bg-card text-muted-foreground border-border hover:border-accent hover:text-foreground"
              }`}
            >
              {f}
            </button>
          ))}
          <span className="ml-auto flex-shrink-0 font-display text-xs text-muted-foreground uppercase tracking-wider">
            {filtered.length} Items
          </span>
        </div>
      </div>

      {/* Product Grid */}
      <section className="bg-background py-10 px-4 sm:px-6 lg:px-8 min-h-[60vh]">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 lg:gap-6">
            {filtered.map((product) => (
              <article
                key={product.id}
                className="group bg-card border border-border hover:border-accent rounded-sm overflow-hidden transition-smooth flex flex-col"
                data-ocid="product-card"
              >
                <div className="relative aspect-[4/5] overflow-hidden">
                  <img
                    src={product.img}
                    alt={product.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-smooth"
                    loading="lazy"
                  />
                  {product.badge && (
                    <Badge className="absolute top-2 left-2 font-display text-[10px] font-bold uppercase tracking-widest bg-accent text-background border-0">
                      {product.badge}
                    </Badge>
                  )}
                  <Badge
                    variant="secondary"
                    className="absolute top-2 right-2 font-display text-[10px] font-bold uppercase tracking-widest"
                  >
                    {product.category}
                  </Badge>
                </div>
                <div className="p-3 flex flex-col flex-1">
                  <h2 className="font-display text-xs font-bold uppercase tracking-wide text-foreground leading-tight min-w-0 break-words flex-1">
                    {product.name}
                  </h2>
                  <div className="mt-3 flex items-center justify-between gap-2">
                    <span className="font-display font-black text-base text-accent">
                      {product.price}
                    </span>
                    <Button
                      size="sm"
                      data-ocid="add-to-cart-btn"
                      onClick={() => handleAddToCart(product)}
                      className={`font-display text-[11px] font-bold uppercase tracking-wider h-7 px-3 transition-smooth ${
                        addedIds.has(product.id)
                          ? "bg-accent/20 text-accent border border-accent"
                          : "bg-accent text-background hover:bg-accent/90"
                      }`}
                    >
                      {addedIds.has(product.id) ? "Added!" : "Add to Cart"}
                    </Button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </Layout>
  );
}
