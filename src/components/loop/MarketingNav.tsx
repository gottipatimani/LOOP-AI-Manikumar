import { Link } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { Logo } from "./Logo";

const LINKS = [
  { label: "Product", href: "#features" },
  { label: "How it works", href: "#how" },
  { label: "Pricing", href: "#pricing" },
  { label: "FAQ", href: "#faq" },
];

export function MarketingNav() {
  return (
    <motion.header
      initial={{ y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5 }}
      className="fixed top-4 inset-x-0 z-50 flex justify-center px-4"
    >
      <nav className="glass rounded-full pl-4 pr-2 py-2 flex items-center gap-6 w-full max-w-3xl">
        <Link to="/">
          <Logo />
        </Link>
        <div className="hidden md:flex items-center gap-1 flex-1 justify-center">
          {LINKS.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="px-3 py-1.5 text-sm text-muted-foreground hover:text-foreground transition rounded-full hover:bg-white/5"
            >
              {l.label}
            </a>
          ))}
        </div>
        <div className="flex items-center gap-1 ml-auto">
          <Link
            to="/login"
            className="hidden sm:inline-flex px-3 py-1.5 text-sm text-muted-foreground hover:text-foreground transition rounded-full"
          >
            Log in
          </Link>
          <Link
            to="/signup"
            className="inline-flex items-center gap-1 rounded-full bg-gradient-aqua px-4 py-1.5 text-sm font-semibold text-[#070B14] hover:brightness-110 transition shadow-[0_0_25px_rgba(29,233,255,0.25)]"
          >
            Get started
          </Link>
        </div>
      </nav>
    </motion.header>
  );
}
