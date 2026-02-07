import { Link, useLocation } from "wouter";
import { Menu, X, Laptop, Monitor, Phone, Home, Info } from "lucide-react";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Button } from "@/components/ui/button";

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [location] = useLocation();

  const links = [
    { href: "/", label: "Home", icon: Home },
    { href: "/laptops", label: "Laptops", icon: Laptop },
    { href: "/accessories", label: "Accessories", icon: Monitor },
    { href: "/about", label: "About Us", icon: Info },
    { href: "/contact", label: "Contact", icon: Phone },
  ];

  const isActive = (path: string) => location === path;

  return (
    <nav className="fixed top-0 w-full z-50 bg-white/90 backdrop-blur-md border-b border-gray-100 shadow-sm">
      <div className="container-width">
        <div className="flex justify-between items-center h-20">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2 group cursor-pointer">
            <div className="w-10 h-10 bg-primary rounded-xl flex items-center justify-center text-white shadow-lg shadow-primary/20 group-hover:scale-105 transition-transform">
              <Laptop className="w-6 h-6" />
            </div>
            <div className="flex flex-col">
              <span className="font-display font-bold text-xl leading-none text-foreground tracking-tight">
                Thakral
              </span>
              <span className="font-body text-xs text-muted-foreground font-medium tracking-wider uppercase">
                Infoways
              </span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-1 bg-secondary/50 p-1.5 rounded-full border border-secondary">
            {links.map((link) => (
              <Link key={link.href} href={link.href}>
                <span
                  className={`
                    px-5 py-2 rounded-full text-sm font-medium transition-all duration-300 cursor-pointer flex items-center gap-2
                    ${isActive(link.href)
                      ? "bg-white text-primary shadow-md shadow-black/5"
                      : "text-muted-foreground hover:text-foreground hover:bg-black/5"
                    }
                  `}
                >
                  {link.label}
                </span>
              </Link>
            ))}
          </div>

          <div className="hidden md:block">
            <Button 
              className="bg-primary hover:bg-primary/90 text-white rounded-xl px-6 shadow-lg shadow-primary/25 hover:shadow-xl hover:shadow-primary/30 transition-all"
              onClick={() => window.location.href = '/contact'}
            >
              Get a Quote
            </Button>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden p-2 rounded-lg bg-secondary text-foreground hover:bg-secondary/80 transition-colors"
          >
            {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-white border-b border-gray-100 overflow-hidden"
          >
            <div className="container-width py-4 flex flex-col gap-2">
              {links.map((link) => (
                <Link key={link.href} href={link.href}>
                  <div
                    onClick={() => setIsOpen(false)}
                    className={`
                      p-4 rounded-xl flex items-center gap-4 cursor-pointer
                      ${isActive(link.href) 
                        ? "bg-primary/5 text-primary font-semibold" 
                        : "text-foreground hover:bg-gray-50"
                      }
                    `}
                  >
                    <link.icon className={`w-5 h-5 ${isActive(link.href) ? "text-primary" : "text-muted-foreground"}`} />
                    {link.label}
                  </div>
                </Link>
              ))}
              <Button 
                className="w-full mt-4 bg-primary text-white rounded-xl py-6 text-lg font-semibold shadow-lg shadow-primary/25"
                onClick={() => {
                  window.location.href = '/contact';
                  setIsOpen(false);
                }}
              >
                Get a Quote
              </Button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
