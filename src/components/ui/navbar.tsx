import { Link } from "wouter";
import { Menu, X, Phone } from "lucide-react";
import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { FormModal } from "./form-modal";

import logo from "@assets/3515823_1767009620895.jpg";

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [showModal, setShowModal] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "Home", href: "/" },
    { name: "About", href: "#about" },
    { name: "Products", href: "#products" },
    { name: "Services", href: "#services" },
    { name: "Clients", href: "#clients" },
    { name: "Contact", href: "#contact" },
  ];

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? "bg-white/95 backdrop-blur-md shadow-sm py-4 border-b border-gray-100"
          : "bg-transparent py-6"
      }`}
    >
      <FormModal type="quote" open={showModal} onOpenChange={setShowModal} />
      <div className="container mx-auto px-4 md:px-6 flex items-center justify-between">
        <Link href="/">
          <a className="flex items-center gap-2 group">
            <div className={`w-12 h-12 flex items-center justify-center rounded-full overflow-hidden border-2 transition-colors ${isScrolled ? "border-primary" : "border-white"}`}>
              <img src={logo} alt="ELCON Logo" className="w-full h-full object-cover" />
            </div>
            <span className={`font-heading font-bold text-2xl tracking-tighter uppercase ${isScrolled ? "text-primary" : "text-white"}`}>
              ELCON ELEVATOR PVT. LTD.
            </span>
          </a>
        </Link>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className={`text-sm font-medium tracking-wide uppercase hover:text-accent transition-colors ${
                isScrolled ? "text-gray-700" : "text-white/90"
              }`}
            >
              {link.name}
            </a>
          ))}
          <Button 
            className={`font-heading uppercase tracking-wider cursor-pointer ${isScrolled ? "" : "bg-white text-primary hover:bg-white/90"}`}
            size="sm"
            onClick={() => setShowModal(true)}
          >
            <Phone className="w-4 h-4 mr-2" />
            Get Quote
          </Button>
        </div>

        {/* Mobile Nav */}
        <div className="md:hidden">
          <Sheet>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon" className={isScrolled ? "text-primary" : "text-white"}>
                <Menu className="w-6 h-6" />
              </Button>
            </SheetTrigger>
            <SheetContent>
              <div className="flex flex-col gap-6 mt-10">
                {navLinks.map((link) => (
                  <a
                    key={link.name}
                    href={link.href}
                    className="text-lg font-heading font-medium uppercase text-primary hover:text-accent transition-colors"
                  >
                    {link.name}
                  </a>
                ))}
                <Button className="w-full font-heading uppercase">
                  <Phone className="w-4 h-4 mr-2" />
                  Get Quote
                </Button>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </nav>
  );
}
