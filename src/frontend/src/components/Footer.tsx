import { SiInstagram, SiTiktok, SiX } from "react-icons/si";

const year = new Date().getFullYear();

const footerLinks = {
  Explore: ["Shop All", "New Drops", "Bestsellers", "Gift Cards"],
  Support: ["FAQ", "Shipping", "Returns", "Size Guide"],
  Company: ["About Us", "Careers", "Contact"],
};

const socialLinks = [
  {
    icon: SiInstagram,
    href: "https://instagram.com/rochersnb",
    label: "Instagram",
  },
  { icon: SiTiktok, href: "https://tiktok.com/@rochersnb", label: "TikTok" },
  { icon: SiX, href: "https://x.com/rochersnb", label: "X (Twitter)" },
];

export function Footer() {
  return (
    <footer className="bg-card border-t border-border mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 pb-8">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-10">
          <div className="col-span-2 md:col-span-1">
            <span className="font-display font-black text-xl tracking-tighter text-foreground uppercase">
              ROCHER SNB
            </span>
            <p className="mt-3 text-muted-foreground text-sm leading-relaxed">
              Urban Arsenal — Shaping Street Culture. Premium streetwear for
              those who move different.
            </p>
          </div>
          {Object.entries(footerLinks).map(([section, links]) => (
            <div key={section}>
              <h4 className="font-display text-xs font-bold uppercase tracking-widest text-foreground mb-4">
                {section}
              </h4>
              <ul className="space-y-2">
                {links.map((link) => (
                  <li key={link}>
                    <a
                      href="/shop"
                      className="text-muted-foreground text-sm hover:text-accent transition-colors duration-200"
                    >
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="border-t border-border pt-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-muted-foreground text-xs tracking-wide uppercase">
            © {year} Rocher SNB. All rights reserved.
          </p>
          <div className="flex items-center gap-4">
            {socialLinks.map(({ icon: Icon, href, label }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={label}
                className="text-muted-foreground hover:text-accent transition-colors duration-200"
              >
                <Icon className="w-4 h-4" />
              </a>
            ))}
          </div>
          <p className="text-muted-foreground text-xs">
            Built with love using{" "}
            <a
              href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(typeof window !== "undefined" ? window.location.hostname : "rocher-snb")}`}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-accent transition-colors duration-200 underline underline-offset-2"
            >
              caffeine.ai
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
