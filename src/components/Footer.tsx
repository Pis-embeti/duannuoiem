import Link from "next/link";

interface FooterProps {
  projectName: string;
}

const FOOTER_NAV = [
  { label: "HOME", href: "/#home" },
  { label: "PROJECT", href: "/#project" },
  { label: "ABOUT", href: "/#about" },
  { label: "CONTACT", href: "/#contact" },
] as const;

const FOOTER_PROJECTS = [
  { label: "01 — DỰ ÁN NUÔI EM", href: "/projects/du-an-nuoi-em" },
  {
    label: "02 — NOCTURNE",
    href: "/projects/nocturne-nghe-thuat-pha-che",
  },
] as const;

export function Footer({ projectName }: FooterProps) {
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-grid">
          <div className="footer-col-brand">
            <Link href="/#home" className="footer-brand">
              <img
                src="/images/logo.jpg"
                alt={projectName}
                className="footer-logo"
              />
              <div>
                <span className="footer-brand-name">{projectName}</span>
                <span className="footer-brand-tag">
                  EDITORIAL &amp; DIGITAL STUDIO
                </span>
              </div>
            </Link>
            <p className="footer-statement">
              Tập thể sáng tạo độc lập theo đuổi ngôn ngữ Minimal Luxury — kết
              hợp thiết kế tinh giản, nền tảng web hiện đại và các dự án cộng
              đồng bền vững tại Việt Nam.
            </p>
          </div>

          <div className="footer-col">
            <span className="footer-col-title">NAVIGATION</span>
            <nav aria-label="Footer navigation">
              <ul className="footer-nav-list">
                {FOOTER_NAV.map((item) => (
                  <li key={item.href}>
                    <Link href={item.href} className="footer-link">
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          </div>

          <div className="footer-col">
            <span className="footer-col-title">SELECTED PROJECTS</span>
            <ul className="footer-nav-list">
              {FOOTER_PROJECTS.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className="footer-link">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
            <p className="footer-credit-note">
              Thành viên: Lê Nguyên Thiện · Lương Văn Thừng · Bùi Quốc Vinh
            </p>
          </div>

          <div className="footer-col">
            <span className="footer-col-title">STUDIO &amp; CONTACT</span>
            <ul className="footer-info-list">
              <li>Tầng 04, 128 Nguyễn Huệ, Quận 1, TP. Hồ Chí Minh</li>
              <li>
                <a
                  href="mailto:contact@bachanglinhngulam.vn"
                  className="footer-info-link"
                >
                  contact@bachanglinhngulam.vn
                </a>
              </li>
              <li>
                <a href="tel:+84900000000" className="footer-info-link">
                  +84 900 000 000
                </a>
              </li>
              <li className="footer-hours">Thứ 2 – Thứ 6 · 09:00 – 18:00</li>
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          <p className="footer-copy">
            © 2026 {projectName}. ALL RIGHTS RESERVED.
          </p>
          <span className="footer-tech">
            NEXT.JS &amp; POSTGRESQL ARCHITECTURE
          </span>
          <a href="#top" className="footer-back-top">
            BACK TO TOP ↑
          </a>
        </div>
      </div>
    </footer>
  );
}
