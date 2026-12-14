import { useEffect, useRef, useState } from "react";
import Button from "./Button.jsx";
import CoffeeIcon from "./CoffeeIcon.jsx";

const navItems = [
  { id: "journey", label: "Аялал" },
  { id: "bug", label: "Алдаа" },
  { id: "next", label: "Дараагийн алхам" },
];

export default function Navbar({ brand = "SWE334" }) {
  const [open, setOpen] = useState(false);
  const menuRef = useRef(null);
  const triggerRef = useRef(null);

  useEffect(() => {
    if (!open) return;
    const onDown = (e) => {
      if (!menuRef.current?.contains(e.target) && !triggerRef.current?.contains(e.target)) setOpen(false);
    };
    const onKey = (e) => {
      if (e.key === "Escape") {
        setOpen(false);
        triggerRef.current?.focus();
      }
    };
    document.addEventListener("mousedown", onDown);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onDown);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <header className="site-header">
      <nav className="nav" aria-label="Үндсэн цэс">
        <a href="#hero" className="logo"><CoffeeIcon size="1.6em" className="brown" />{brand}</a>

        {/* Desktop */}
        <div className="nav-desktop">
          {navItems.map((item) => (
            <a key={item.id} href={`#${item.id}`} className="nav-link">{item.label}</a>
          ))}
          <Button as="a" href="#coffee" size="sm"><CoffeeIcon /> Кофе</Button>
        </div>

        {/* Mobile */}
        <div className="nav-mobile">
          <Button
            ref={triggerRef}
            variant="ghost"
            size="sm"
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() => setOpen((v) => !v)}
          >
            {open ? "Хаах" : "Цэс"}
          </Button>

          {open && (
            <div id="mobile-menu" ref={menuRef} className="mobile-menu">
              {navItems.map((item) => (
                <a key={item.id} href={`#${item.id}`} className="mobile-link" onClick={() => setOpen(false)}>
                  {item.label}
                </a>
              ))}
              <Button as="a" href="#coffee" size="sm" className="btn-block" onClick={() => setOpen(false)}>
                <CoffeeIcon /> Кофе аваад өгөх
              </Button>
            </div>
          )}
        </div>
      </nav>
    </header>
  );
}
