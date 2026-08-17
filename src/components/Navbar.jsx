import { Menu, Sparkles, X } from "lucide-react";
import { useEffect, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import Button from "./Button";

const navLinks = [
  { label: "Home", to: "/" },
  { label: "Practice", to: "/practice" },
  { label: "History", to: "/history" },
];

function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    setIsOpen(false);
  }, [location.pathname]);

  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-white/5 backdrop-blur-2xl">
      <div className="container flex min-h-20 items-center justify-between">
        <Link className="flex items-center gap-3" to="/">
          <div className="flex h-11 w-11 items-center justify-center rounded-2xl border border-fuchsia-300/30 bg-gradient-to-br from-violet-500/30 via-fuchsia-500/20 to-amber-300/20 text-fuchsia-100 shadow-glow">
            <Sparkles className="h-5 w-5" />
          </div>
          <div>
            <p className="text-base font-semibold tracking-tight text-white">Interview Mirror</p>
            <p className="text-xs text-violet-200/80">Be kind to yourself while you practice ✿</p>
          </div>
        </Link>

        <nav className="hidden items-center gap-2 md:flex" aria-label="Primary navigation">
          {navLinks.map((link) => (
            <NavLink
              key={link.to}
              className={({ isActive }) =>
                [
                  "rounded-2xl px-4 py-2 text-sm font-medium transition",
                  isActive
                    ? "bg-white/10 text-white shadow-glow ring-1 ring-white/10"
                    : "text-violet-100 hover:bg-white/5 hover:text-white",
                ].join(" ")
              }
              to={link.to}
            >
              {link.label}
            </NavLink>
          ))}
        </nav>

        <div className="hidden md:block">
          <Button className="px-5 py-2.5" variant="primary">
            <Link to="/practice">Start Practice</Link>
          </Button>
        </div>

        <button
          aria-expanded={isOpen}
          aria-label="Toggle navigation menu"
          className="rounded-2xl border border-white/10 bg-white/5 p-3 text-violet-100 transition hover:bg-white/10 md:hidden"
          onClick={() => setIsOpen((current) => !current)}
          type="button"
        >
          {isOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {isOpen ? (
        <div className="border-t border-white/10 bg-[#140b28]/90 backdrop-blur-xl md:hidden">
          <div className="container flex flex-col gap-3 py-4">
            {navLinks.map((link) => (
              <NavLink
                key={link.to}
                className={({ isActive }) =>
                  [
                    "rounded-2xl px-4 py-3 text-sm font-medium transition",
                    isActive ? "bg-white/10 text-white" : "text-violet-100 hover:bg-white/5 hover:text-white",
                  ].join(" ")
                }
                to={link.to}
              >
                {link.label}
              </NavLink>
            ))}
            <Button className="w-full" onClick={() => setIsOpen(false)}>
              <Link to="/practice">Start Practice</Link>
            </Button>
          </div>
        </div>
      ) : null}
    </header>
  );
}

export default Navbar;
