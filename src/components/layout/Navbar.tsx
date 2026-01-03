import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Sprout, Menu, X } from "lucide-react";
import { LanguageSelector } from "@/components/LanguageSelector";
import { NotificationBell } from "@/components/NotificationBell";
import { useLanguage } from "@/contexts/LanguageContext";

export const Navbar = () => {
  const navigate = useNavigate();
  const [isOpen, setIsOpen] = useState(false);
  const { t } = useLanguage();

  const navLinks = [
    { label: t('nav.home'), path: "/" },
    { label: t('nav.marketplace'), path: "/marketplace" },
    { label: t('nav.rentals'), path: "/rentals" },
    { label: t('nav.weather'), path: "/weather" },
    { label: t('nav.prices'), path: "/prices" },
  ];

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-lg border-b border-border">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        <div className="flex items-center justify-between h-16">
          <Link to="/" className="flex items-center gap-2">
            <div className="w-10 h-10 bg-primary rounded-xl flex items-center justify-center">
              <Sprout className="w-6 h-6 text-primary-foreground" />
            </div>
            <span className="font-display font-bold text-xl text-foreground">Agri Expert</span>
          </Link>

          <div className="hidden md:flex items-center gap-6">
            {navLinks.map((link) => (
              <Link key={link.path} to={link.path} className="text-muted-foreground hover:text-foreground transition-colors">
                {link.label}
              </Link>
            ))}
          </div>

          <div className="hidden md:flex items-center gap-2">
            <LanguageSelector />
            <NotificationBell />
            <Button variant="ghost" onClick={() => navigate("/auth")}>{t('nav.login')}</Button>
            <Button onClick={() => navigate("/auth")}>{t('nav.getStarted')}</Button>
          </div>

          <div className="flex md:hidden items-center gap-2">
            <LanguageSelector />
            <NotificationBell />
            <button onClick={() => setIsOpen(!isOpen)}>
              {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {isOpen && (
        <div className="md:hidden bg-background border-t border-border p-4 space-y-3">
          {navLinks.map((link) => (
            <Link key={link.path} to={link.path} className="block py-2 text-foreground" onClick={() => setIsOpen(false)}>
              {link.label}
            </Link>
          ))}
          <Button className="w-full" onClick={() => { navigate("/auth"); setIsOpen(false); }}>{t('nav.getStarted')}</Button>
        </div>
      )}
    </nav>
  );
};
