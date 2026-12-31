"use client";

import { Drawer } from "@mantine/core";
import { Link, usePathname } from "@/i18n/navigation";
import { PATHS } from "@repo/routes";
import { cx } from "@repo/design/cn";
import { MOBILE_LINKS } from "./header-nav.data";
import styles from "./shell-header.module.css";

interface MobileMenuProps {
  opened: boolean;
  onClose: () => void;
}

export function MobileMenu({ opened, onClose }: MobileMenuProps) {
  const pathname = usePathname();

  return (
    <Drawer
      opened={opened}
      onClose={onClose}
      position="right"
      size="min(380px, 88vw)"
      withCloseButton={false}
      classNames={{
        content: styles.mobileDrawerContent,
        body: styles.mobileDrawerBody,
      }}
      aria-label="Mobile navigation"
    >
      <div className={styles.mobileHeader}>
        <div>
          <h2 className={styles.mobileTitle}>Explore Astrology</h2>
          <p className={styles.mobileSubtitle}>
            Guidance, made more accessible.
          </p>
        </div>

        <button
          type="button"
          className={styles.mobileClose}
          onClick={onClose}
          aria-label="Close menu"
        >
          <i className="fa-solid fa-xmark" aria-hidden="true" />
        </button>
      </div>

      <div className={styles.mobileBody}>
        <nav className={styles.mobileLinks} aria-label="Mobile primary links">
          {MOBILE_LINKS.map((item) => {
            const isExternal = item.href.startsWith("http");
            const isActive =
              !isExternal &&
              (item.href === PATHS.HOME
                ? pathname === "/"
                : pathname.startsWith(item.href.split("?")[0] ?? item.href));

            if (isExternal) {
              return (
                <a
                  key={item.label}
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={styles.mobileLinkItem}
                  onClick={onClose}
                >
                  <i className={item.icon} aria-hidden="true" />
                  <span>{item.label}</span>
                  <i
                    className={cx("fa-solid fa-angle-right", styles.mobileArrow)}
                    aria-hidden="true"
                  />
                </a>
              );
            }

            return (
              <Link
                key={item.label}
                href={item.href}
                className={cx(
                  styles.mobileLinkItem,
                  isActive && styles.mobileLinkActive,
                )}
                onClick={onClose}
              >
                <i className={item.icon} aria-hidden="true" />
                <span>{item.label}</span>
                <i
                  className={cx("fa-solid fa-angle-right", styles.mobileArrow)}
                  aria-hidden="true"
                />
              </Link>
            );
          })}
        </nav>

        <div className={styles.mobileActions}>
          <Link
            href={PATHS.LOGIN}
            className={cx(styles.loginBtn, styles.mobileLoginBtn)}
            onClick={onClose}
          >
            <i className="fa-regular fa-user" aria-hidden="true" />
            <span>Login / Register</span>
          </Link>

          <Link
            href={PATHS.CONSULTANTS.ROOT}
            className={cx(styles.primaryBtn, styles.mobilePrimaryBtn)}
            onClick={onClose}
          >
            <span className={styles.btnShine} aria-hidden="true" />
            <i className="fa-solid fa-star-of-life" aria-hidden="true" />
            <span>Find Astrologer</span>
            <i
              className={cx("fa-solid fa-arrow-right", styles.btnArrow)}
              aria-hidden="true"
            />
          </Link>
        </div>

        <div className={styles.mobileFooter}>
          <i className="fa-solid fa-shield-halved" aria-hidden="true" />
          <span>Private &amp; Secure Consultation</span>
        </div>
      </div>
    </Drawer>
  );
}
