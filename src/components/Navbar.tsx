"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

interface NavbarProps {
  projectName: string;
}

const NAV_ITEMS = [
  { label: "HOME", href: "/#home", id: "home" },
  { label: "PROJECT", href: "/#project", id: "project" },
  { label: "ABOUT", href: "/#about", id: "about" },
  { label: "CONTACT", href: "/#contact", id: "contact" },
] as const;

export function Navbar({ projectName }: NavbarProps) {
  const pathname = usePathname();
  const isProjectDetail = pathname?.startsWith("/projects");
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeId, setActiveId] = useState<string>(
    isProjectDetail ? "project" : "home"
  );

  useEffect(() => {
    if (isProjectDetail) {
      setActiveId("project");
      return;
    }

    const sections = NAV_ITEMS.map((item) =>
      document.getElementById(item.id)
    ).filter((el): el is HTMLElement => el !== null);

    if (sections.length === 0) return;

    const handleScroll = () => {
      const marker = window.scrollY + window.innerHeight * 0.35;
      let current: string = "home";
      for (const section of sections) {
        if (section.offsetTop <= marker) {
          current = section.id;
        }
      }
      setActiveId(current);
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [isProjectDetail]);

  return (
    <>
      <header className="navbar">
        <div className="container navbar-inner">
          <Link href="/#home" className="navbar-brand" aria-label={projectName}>
            <img
              src="/images/logo.jpg"
              alt={projectName}
              className="navbar-logo"
            />
          </Link>

          <nav aria-label="Primary">
            <ul className="navbar-links">
              {NAV_ITEMS.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className={`navbar-link ${
                      activeId === item.id ? "is-active" : ""
                    }`}
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <button
            type="button"
            className="navbar-toggle"
            aria-expanded={menuOpen}
            aria-controls="mobile-navigation"
            onClick={() => setMenuOpen((prev) => !prev)}
          >
            {menuOpen ? "CLOSE" : "MENU"}
          </button>
        </div>

        <div className="navbar-progress" aria-hidden="true" />
      </header>

      <nav
        id="mobile-navigation"
        aria-label="Mobile"
        className={`mobile-menu ${menuOpen ? "open" : ""}`}
      >
        <ul className="mobile-menu-list">
          {NAV_ITEMS.map((item) => (
            <li key={item.href}>
              <Link
                href={item.href}
                className={`mobile-menu-link ${
                  activeId === item.id ? "is-active" : ""
                }`}
                onClick={() => setMenuOpen(false)}
              >
                {item.label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </>
  );
}
