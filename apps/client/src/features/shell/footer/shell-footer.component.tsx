"use client";

import { useState } from "react";
import { Link } from "@/i18n/navigation";
import { PATHS } from "@repo/routes";
import {
  FOOTER_COLUMNS,
  FOOTER_SOCIAL_LINKS,
  FOOTER_TRUST_ITEMS,
} from "./footer.data";
import styles from "./shell-footer.module.css";

export function ShellFooter() {
  const [logoFailed, setLogoFailed] = useState(false);

  const handleBackToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className={styles.footer} id="aib-footer">
      <div className={styles.container}>
        {/* Trust & Assurance */}
        <div className={styles.trustGrid}>
          {FOOTER_TRUST_ITEMS.map((item) => (
            <div key={item.title} className={styles.trustItem}>
              <div className={styles.trustIcon} aria-hidden="true">
                <i className={item.icon} />
              </div>
              <div>
                <h4 className={styles.trustTitle}>{item.title}</h4>
                <p className={styles.trustText}>{item.description}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Main Footer */}
        <div className={styles.mainGrid}>
          <div className={styles.brandCol}>
            <Link href={PATHS.HOME} className={styles.logoLink}>
              {logoFailed ? (
                <span className={styles.logoFallback}>
                  Astrology<span> in Bharat</span>
                </span>
              ) : (
                <img
                  src="/images/web-logo-white.png"
                  alt="Astrology in Bharat"
                  width={190}
                  height={60}
                  loading="lazy"
                  className={styles.logo}
                  onError={() => setLogoFailed(true)}
                />
              )}
            </Link>

            <h3 className={styles.tagline}>
              Ancient Wisdom.
              <br />
              <span>Modern Guidance.</span>
            </h3>

            <p className={styles.brandCopy}>
              Explore astrology, discover meaningful insights and connect with
              astrologers from the comfort of your home.
            </p>
          </div>

          {FOOTER_COLUMNS.map((col, idx) => {
            const showSocial = idx === FOOTER_COLUMNS.length - 1;
            return (
              <div key={col.title} className={styles.linksCol}>
                <h3 className={styles.colTitle}>{col.title}</h3>
                <ul className={styles.linkList}>
                  {col.links.map((link) => (
                    <li key={link.label}>
                      <Link href={link.href} className={styles.link}>
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>

                {showSocial && (
                  <div className={styles.socialRow}>
                    {FOOTER_SOCIAL_LINKS.map((social) => (
                      <a
                        key={social.label}
                        href={social.href}
                        aria-label={social.label}
                        className={styles.socialLink}
                      >
                        <i className={social.icon} aria-hidden="true" />
                      </a>
                    ))}
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Contact Bar */}
        <div className={styles.contactBar}>
          <div className={styles.contactItems}>
            <a href="tel:+919999999999" className={styles.contactItem}>
              <span className={styles.contactIcon} aria-hidden="true">
                <i className="fa-solid fa-phone-volume" />
              </span>
              <div>
                <small>Call Us</small>
                <strong>+91 99999 99999</strong>
              </div>
            </a>

            <a
              href="mailto:support@astrologyinbharat.com"
              className={styles.contactItem}
            >
              <span className={styles.contactIcon} aria-hidden="true">
                <i className="fa-regular fa-envelope" />
              </span>
              <div>
                <small>Email Us</small>
                <strong>support@astrologyinbharat.com</strong>
              </div>
            </a>
          </div>

          <div className={styles.contactNote}>
            <i className="fa-regular fa-clock" aria-hidden="true" />
            <span>Consult from anywhere, at your convenience.</span>
          </div>
        </div>

        {/* Disclaimer */}
        <div className={styles.disclaimer}>
          <p>
            <strong>Disclaimer:</strong> Astrology is intended for guidance and
            personal reflection. Individual experiences may vary.
          </p>
        </div>

        {/* Bottom Copyright */}
        <div className={styles.bottom}>
          <p>&copy; 2026 Astrology in Bharat. All rights reserved.</p>
          <button
            type="button"
            className={styles.backToTop}
            onClick={handleBackToTop}
            aria-label="Back to top"
          >
            <i className="fa-solid fa-arrow-up" aria-hidden="true" />
          </button>
        </div>
      </div>
    </footer>
  );
}
