import { Link } from "@tanstack/react-router";
import { Logo } from "./Logo";

export function MarketingFooter() {
  return (
    <footer className="border-t border-white/5 mt-32 pt-16 pb-10 px-6">
      <div className="mx-auto max-w-6xl grid gap-10 md:grid-cols-5">
        <div className="md:col-span-2">
          <Logo />
          <p className="mt-4 max-w-sm text-sm text-muted-foreground leading-relaxed">
            LOOP is the AI customer feedback intelligence platform for product
            teams that ship what customers actually want.
          </p>
          <div className="mt-4 flex items-center gap-2">
            <span className="h-2 w-2 rounded-full bg-[#00E676] animate-pulse-glow" />
            <span className="text-xs text-muted-foreground">
              All systems operational
            </span>
          </div>
        </div>
        {[
          {
            title: "Product",
            links: [
              "Features",
              "Ask LOOP",
              "Integrations",
              "Changelog",
              "Roadmap",
            ],
          },
          {
            title: "Company",
            links: ["About", "Customers", "Careers", "Blog", "Press"],
          },
          {
            title: "Resources",
            links: ["Docs", "API", "Security", "Status", "Contact"],
          },
        ].map((col) => (
          <div key={col.title}>
            <div className="text-xs uppercase tracking-widest text-foreground/80 font-semibold">
              {col.title}
            </div>
            <ul className="mt-4 space-y-2">
              {col.links.map((l) => (
                <li key={l}>
                  <a
                    href="#"
                    className="text-sm text-muted-foreground hover:text-foreground transition"
                  >
                    {l}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <div className="mx-auto max-w-6xl mt-12 pt-6 border-t border-white/5 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-muted-foreground">
        <div>
          © {new Date().getFullYear()} LOOP Labs, Inc. All rights reserved.
        </div>
        <div className="flex items-center gap-4">
          <a href="#" className="hover:text-foreground">
            Privacy
          </a>
          <a href="#" className="hover:text-foreground">
            Terms
          </a>
          <Link to="/login" className="hover:text-foreground">
            Log in
          </Link>
        </div>
      </div>
    </footer>
  );
}
