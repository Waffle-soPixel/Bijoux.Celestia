"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Search, Menu, X, Sun, Moon } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { useTheme } from "@/context/ThemeContext";
import SearchModal from "./SearchModal";
import styles from "@/StylePages/header.module.css";

export default function Header() {
  const pathname = usePathname();
  const { language, setLanguage, t } = useLanguage();
  const { theme, toggleTheme } = useTheme();
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const logoRef = React.useRef<HTMLAnchorElement>(null);

  const navLinks = [
    { label: t.nav.creations, href: "/collection" },
    { label: t.nav.savoirFaire, href: "/savoir-faire" },
    { label: t.nav.guideTaille, href: "/guide-taille" },
    { label: t.nav.livraison, href: "/livraison" },
  ];

  // Sur la page d'accueil ("/"), transition continue du logo
  // de sa position Hero vers sa place d'ancrage dans le Header
  const isHome = pathname === "/";

  useEffect(() => {
    let ticking = false;

    const updateScroll = () => {
      const y = window.scrollY;
      const scrolled = y > 220;
      setIsScrolled((prev) => (prev !== scrolled ? scrolled : prev));

      if (logoRef.current) {
        const progress = isHome ? Math.min(Math.max(y / 220, 0), 1) : 1;
        logoRef.current.style.setProperty("--logo-progress", String(progress));
      }
      ticking = false;
    };

    const handleScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(updateScroll);
        ticking = true;
      }
    };

    updateScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [isHome]);

  const toggleLanguage = () => {
    setLanguage(language === "fr" ? "ar" : "fr");
  };

  return (
    <>
      <header className={`${styles.header} ${isScrolled ? styles.headerScrolled : ""}`}>
        <div className={styles.container}>

          {/* ─── Colonne GAUCHE (Nav Desktop / Hamburger Mobile) ─── */}
          <div className={styles.colLeft}>
            <button
              onClick={() => setIsMobileMenuOpen(true)}
              aria-label="Ouvrir le menu"
              className={styles.hamburgerBtn}
            >
              <Menu size={22} strokeWidth={1.6} />
            </button>

            <nav aria-label="Navigation principale" className={styles.navDesktop}>
              {navLinks.map((link, idx) => (
                <Link key={idx} href={link.href} className={styles.navLink}>
                  <span>{link.label}</span>
                </Link>
              ))}
            </nav>
          </div>

          {/* ─── Colonne CENTRALE (Logo Celestia animé) ─── */}
          <div className={styles.colCenter}>
            <Link
              ref={logoRef}
              href="/"
              aria-label="Celestia Bijoux – Accueil"
              className={`${styles.logo} ${isHome ? styles.logoHome : styles.logoStatic}`}
              style={
                {
                  "--logo-progress": isHome ? 0 : 1,
                } as React.CSSProperties
              }
            >
              Celestia
            </Link>
          </div>

          {/* ─── Colonne DROITE (Langue, Mode Sombre/Clair, Recherche) ─── */}
          <div className={styles.colRight}>
            {/* Switch Langue Segmenté (FR / عربي) */}
            <div className={styles.langSwitch} role="group" aria-label="Sélection de la langue">
              <button
                type="button"
                onClick={() => setLanguage("fr")}
                className={`${styles.langOption} ${language === "fr" ? styles.langOptionActive : ""}`}
                aria-pressed={language === "fr"}
                title="Passer en Français"
              >
                <span className={styles.flagCircle}>
                  <svg viewBox="0 0 900 600" className={styles.flagSvg} aria-hidden="true">
                    <rect width="300" height="600" fill="#002395" />
                    <rect x="300" width="300" height="600" fill="#ffffff" />
                    <rect x="600" width="300" height="600" fill="#ed2939" />
                  </svg>
                </span>
                <span>FR</span>
              </button>

              <button
                type="button"
                onClick={() => setLanguage("ar")}
                className={`${styles.langOption} ${language === "ar" ? styles.langOptionActive : ""}`}
                aria-pressed={language === "ar"}
                title="التبديل إلى العربية"
              >
                <span className={styles.flagCircle}>
                  <svg viewBox="0 0 900 600" className={styles.flagSvg} aria-hidden="true">
                    <rect width="450" height="600" fill="#006233" />
                    <rect x="450" width="450" height="600" fill="#ffffff" />
                    <circle cx="450" cy="300" r="150" fill="#d21034" />
                    <circle cx="480" cy="300" r="120" fill="#ffffff" />
                    <polygon
                      points="450,210 468,265 526,265 479,299 497,354 450,320 403,354 421,299 374,265 432,265"
                      fill="#d21034"
                    />
                  </svg>
                </span>
                <span>عربي</span>
              </button>
            </div>

            {/* Toggle Thème Sombre / Clair */}
            <button
              onClick={toggleTheme}
              aria-label={theme === "light" ? "Activer le mode sombre" : "Activer le mode clair"}
              title={theme === "light" ? "Mode sombre" : "Mode clair"}
              className={styles.iconBtn}
            >
              {theme === "dark" ? (
                <Sun size={19} strokeWidth={1.6} />
              ) : (
                <Moon size={19} strokeWidth={1.6} />
              )}
            </button>

            {/* Bouton Recherche */}
            <button
              onClick={() => setIsSearchOpen(true)}
              aria-label="Rechercher un bijou"
              title="Rechercher"
              className={styles.iconBtn}
            >
              <Search size={19} strokeWidth={1.6} />
            </button>
          </div>
        </div>
      </header>

      {/* ─── MODAL DE RECHERCHE ─── */}
      <SearchModal isOpen={isSearchOpen} onClose={() => setIsSearchOpen(false)} />

      {/* ─── MENU MOBILE (Drawer latéral) ─── */}
      {isMobileMenuOpen && (
        <div
          role="dialog"
          aria-modal="true"
          onClick={() => setIsMobileMenuOpen(false)}
          className={styles.drawerOverlay}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className={styles.drawerContent}
          >
            <div>
              <div className={styles.drawerHeader}>
                <Link
                  href="/"
                  onClick={() => setIsMobileMenuOpen(false)}
                  className={styles.drawerLogo}
                >
                  Celestia
                </Link>
                <button
                  onClick={() => setIsMobileMenuOpen(false)}
                  aria-label="Fermer le menu"
                  className={styles.drawerCloseBtn}
                >
                  <X size={20} strokeWidth={1.6} />
                </button>
              </div>

              <nav className={styles.drawerNav}>
                {navLinks.map((link, idx) => (
                  <Link
                    key={idx}
                    href={link.href}
                    onClick={() => setIsMobileMenuOpen(false)}
                    className={styles.drawerNavLink}
                  >
                    <span>{link.label}</span>
                  </Link>
                ))}

                <Link
                  href="/notre-histoire"
                  onClick={() => setIsMobileMenuOpen(false)}
                  className={styles.drawerNavLink}
                >
                  {t.nav.notreHistoire}
                </Link>

                <Link
                  href="/contact"
                  onClick={() => setIsMobileMenuOpen(false)}
                  className={styles.drawerNavLink}
                >
                  {t.nav.contact}
                </Link>
              </nav>
            </div>

            <div className={styles.drawerFooter}>
              <div className={styles.drawerFooterRow}>
                {/* Switch Langue Mobile */}
                <div className={styles.langSwitch} role="group" aria-label="Sélection de la langue">
                  <button
                    type="button"
                    onClick={() => setLanguage("fr")}
                    className={`${styles.langOption} ${language === "fr" ? styles.langOptionActive : ""}`}
                    aria-pressed={language === "fr"}
                  >
                    <span className={styles.flagCircle}>
                      <svg viewBox="0 0 900 600" className={styles.flagSvg} aria-hidden="true">
                        <rect width="300" height="600" fill="#002395" />
                        <rect x="300" width="300" height="600" fill="#ffffff" />
                        <rect x="600" width="300" height="600" fill="#ed2939" />
                      </svg>
                    </span>
                    <span>FR</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => setLanguage("ar")}
                    className={`${styles.langOption} ${language === "ar" ? styles.langOptionActive : ""}`}
                    aria-pressed={language === "ar"}
                  >
                    <span className={styles.flagCircle}>
                      <svg viewBox="0 0 900 600" className={styles.flagSvg} aria-hidden="true">
                        <rect width="450" height="600" fill="#006233" />
                        <rect x="450" width="450" height="600" fill="#ffffff" />
                        <circle cx="450" cy="300" r="150" fill="#d21034" />
                        <circle cx="480" cy="300" r="120" fill="#ffffff" />
                        <polygon
                          points="450,210 468,265 526,265 479,299 497,354 450,320 403,354 421,299 374,265 432,265"
                          fill="#d21034"
                        />
                      </svg>
                    </span>
                    <span>عربي</span>
                  </button>
                </div>

                <button
                  onClick={toggleTheme}
                  className={styles.drawerFooterBtn}
                >
                  {theme === "dark" ? <Sun size={15} /> : <Moon size={15} />}
                  <span>{theme === "dark" ? "Clair" : "Sombre"}</span>
                </button>
              </div>

              <p className={styles.drawerFootnote}>
                Livraison 58 wilayas · Paiement à la réception
              </p>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
