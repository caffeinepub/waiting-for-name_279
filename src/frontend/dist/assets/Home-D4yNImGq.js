import { j as jsxRuntimeExports, L as Link } from "./index-BTc_iT5X.js";
import { c as createLucideIcon, L as Layout, B as Button } from "./Layout-gOYNAxzv.js";
import { B as Badge } from "./badge-18LSCQH0.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$1 = [
  ["path", { d: "M5 12h14", key: "1ays0h" }],
  ["path", { d: "m12 5 7 7-7 7", key: "xquz4c" }]
];
const ArrowRight = createLucideIcon("arrow-right", __iconNode$1);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [["path", { d: "m9 18 6-6-6-6", key: "mthhwq" }]];
const ChevronRight = createLucideIcon("chevron-right", __iconNode);
const collections = [
  {
    id: "baggy-pants",
    name: "Baggy Pants",
    headline: "BAGGY CARGO PANTS",
    description: "Wide-leg oversized cargo pants built for the streets. Multiple pockets, relaxed fit, premium streetwear construction.",
    filter: "Baggy Pants",
    accent: "Signature Drop",
    img: "https://picsum.photos/seed/baggycargo/600/700"
  },
  {
    id: "gym-tshirts",
    name: "Gym Tshirts",
    headline: "GYM TRAINING TSHIRTS",
    description: "High-performance gym tshirts with urban graphic prints. Moisture-wicking fabric meets streetwear aesthetics.",
    filter: "Gym Tshirts",
    accent: "Best Seller",
    img: "https://picsum.photos/seed/gymtshirt/600/700"
  },
  {
    id: "streetwear",
    name: "Streetwear",
    headline: "URBAN STREETWEAR",
    description: "Hoodies, tees, and outerwear for those who move through the city with purpose. Raw, bold, unfiltered.",
    filter: "Streetwear",
    accent: "New Season",
    img: "https://picsum.photos/seed/urbanstreet/600/700"
  }
];
const featuredItems = [
  {
    name: "ROCHER CARGO PANTS // BLACK",
    price: "₹2,499",
    img: "https://picsum.photos/seed/cargo1/300/340"
  },
  {
    name: "GRAFFITI TEE // WHITE",
    price: "₹1,299",
    img: "https://picsum.photos/seed/grafftee1/300/340"
  },
  {
    name: "GRAFFITI TEE // BLACK",
    price: "₹1,299",
    img: "https://picsum.photos/seed/grafftee2/300/340"
  },
  {
    name: "STREETWEAR HOODIE // BLACK",
    price: "₹2,999",
    img: "https://picsum.photos/seed/hoodie1/300/340"
  }
];
function Home() {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(Layout, { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "section",
      {
        className: "relative w-full overflow-hidden",
        style: { minHeight: "88vh" },
        "aria-label": "Hero — Rocher SNB Featured Collection",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "div",
            {
              className: "absolute inset-0 bg-cover bg-center bg-no-repeat",
              style: {
                backgroundImage: "url('/assets/generated/hero-streetwear.dim_1200x700.jpg')"
              }
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute inset-0 bg-gradient-to-r from-background via-background/80 to-transparent" }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col justify-center h-full py-24", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-display text-xs font-bold tracking-[0.3em] uppercase text-accent mb-4", children: "Featured Collection" }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "h1",
              {
                className: "font-display font-black uppercase text-foreground leading-none tracking-tight",
                style: { fontSize: "clamp(2.8rem, 7vw, 6rem)" },
                children: [
                  "URBAN ARSENAL //",
                  /* @__PURE__ */ jsxRuntimeExports.jsx("br", {}),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-accent", children: "SHAPING" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("br", {}),
                  "STREET CULTURE"
                ]
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-6 font-body text-muted-foreground text-lg max-w-md", children: "Premium streetwear, baggy cargo pants, and gym tshirts crafted for the urban generation." }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-8 flex flex-wrap gap-4", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/shop", "data-ocid": "hero-shop-btn", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Button, { className: "font-display font-black uppercase tracking-widest text-sm px-8 py-3 h-auto bg-accent text-background hover:bg-accent/90 neon-glow transition-smooth", children: "SHOP THE COLLECTION" }) }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/about", "data-ocid": "hero-about-btn", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
                Button,
                {
                  variant: "outline",
                  className: "font-display font-bold uppercase tracking-widest text-sm px-8 py-3 h-auto border-foreground/30 text-foreground hover:border-accent hover:text-accent transition-smooth",
                  children: [
                    "OUR STORY ",
                    /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronRight, { className: "w-4 h-4 ml-1" })
                  ]
                }
              ) })
            ] })
          ] })
        ]
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      "section",
      {
        className: "bg-muted/30 py-20 px-4 sm:px-6 lg:px-8",
        "aria-labelledby": "collections-heading",
        children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-7xl mx-auto", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-end justify-between mb-10", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-display text-xs font-bold tracking-[0.3em] uppercase text-accent mb-2", children: "Shop By Category" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "h2",
                {
                  id: "collections-heading",
                  className: "font-display font-black uppercase text-foreground text-4xl tracking-tight",
                  children: "COLLECTIONS"
                }
              )
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              Link,
              {
                to: "/shop",
                className: "hidden sm:flex items-center gap-2 text-muted-foreground hover:text-accent transition-colors duration-200 font-display text-xs font-bold uppercase tracking-widest",
                children: [
                  "View All ",
                  /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowRight, { className: "w-4 h-4" })
                ]
              }
            )
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-1 md:grid-cols-3 gap-6", children: collections.map((col) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
            Link,
            {
              to: "/shop",
              "data-ocid": `collection-card-${col.id}`,
              className: "group relative overflow-hidden rounded-sm bg-card border border-border hover:border-accent transition-smooth block",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "aspect-[3/4] overflow-hidden", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "img",
                    {
                      src: col.img,
                      alt: col.name,
                      className: "w-full h-full object-cover transition-smooth group-hover:scale-105",
                      loading: "lazy"
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute inset-0 bg-gradient-to-t from-background/90 via-background/30 to-transparent" })
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "absolute inset-x-0 bottom-0 p-5", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(Badge, { className: "mb-2 font-display text-[10px] font-bold uppercase tracking-widest bg-accent text-background border-0", children: col.accent }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display font-black uppercase text-foreground text-xl tracking-tight leading-tight group-hover:text-accent transition-colors duration-200", children: col.headline }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-body text-muted-foreground text-sm mt-1 line-clamp-2", children: col.description }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-4 flex items-center gap-2 text-accent font-display text-xs font-bold uppercase tracking-widest", children: [
                    "Shop Now ",
                    /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowRight, { className: "w-3.5 h-3.5" })
                  ] })
                ] })
              ]
            },
            col.id
          )) })
        ] })
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      "section",
      {
        className: "bg-background py-20 px-4 sm:px-6 lg:px-8",
        "aria-labelledby": "new-drops-heading",
        children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-7xl mx-auto", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex items-end justify-between mb-10", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-display text-xs font-bold tracking-[0.3em] uppercase text-accent mb-2", children: "Just In" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "h2",
              {
                id: "new-drops-heading",
                className: "font-display font-black uppercase text-foreground text-4xl tracking-tight",
                children: "NEW DROPS"
              }
            )
          ] }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-2 lg:grid-cols-4 gap-4", children: featuredItems.map((item) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
            Link,
            {
              to: "/shop",
              "data-ocid": "new-drop-card",
              className: "group bg-card border border-border hover:border-accent rounded-sm overflow-hidden transition-smooth block",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "aspect-square overflow-hidden", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "img",
                  {
                    src: item.img,
                    alt: item.name,
                    className: "w-full h-full object-cover group-hover:scale-105 transition-smooth",
                    loading: "lazy"
                  }
                ) }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "p-3 flex items-end justify-between", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-display text-xs font-bold uppercase tracking-wide text-foreground leading-tight group-hover:text-accent transition-colors duration-200 min-w-0 pr-2 truncate", children: item.name }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-display font-black text-sm text-background bg-accent px-2 py-0.5 rounded-sm flex-shrink-0", children: item.price })
                ] })
              ]
            },
            item.name
          )) })
        ] })
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      "section",
      {
        className: "bg-card border-y border-border py-20 px-4 sm:px-6 lg:px-8",
        "aria-labelledby": "manifesto-heading",
        children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-4xl mx-auto text-center", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-display text-xs font-bold tracking-[0.3em] uppercase text-accent mb-4", children: "Our Ethos" }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "h2",
            {
              id: "manifesto-heading",
              className: "font-display font-black uppercase text-foreground leading-tight tracking-tight mb-6",
              style: { fontSize: "clamp(2rem, 5vw, 4rem)" },
              children: [
                "BUILT FOR THE STREETS.",
                " ",
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-accent", children: "WORN BY THE BOLD." })
              ]
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-body text-muted-foreground text-lg max-w-2xl mx-auto mb-8", children: "Rocher SNB is not just clothing — it's armor for the urban warrior. From oversized baggy cargo pants to premium gym tshirts with street graphics, every piece is designed to make a statement." }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/about", "data-ocid": "manifesto-cta", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
            Button,
            {
              variant: "outline",
              className: "font-display font-black uppercase tracking-widest text-sm px-8 py-3 h-auto border-accent text-accent hover:bg-accent hover:text-background transition-smooth",
              children: "DISCOVER OUR STORY"
            }
          ) })
        ] })
      }
    )
  ] });
}
export {
  Home as default
};
