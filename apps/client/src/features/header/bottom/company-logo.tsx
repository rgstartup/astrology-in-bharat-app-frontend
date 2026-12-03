import { Link } from "@/i18n/navigation";
import Image from "next/image";
import styles from "./logo.module.css";

const CompanyLogo = () => {
  return (
    <Link className={styles.logoLink} href="/">
      <Image
        src="/images/web-logo.png"
        alt="logo"
        width={240}
        height={120}
        loading="eager"
        priority
        quality={100}
        unoptimized
        className={styles.logoImage}
      />
    </Link>
  );
};

export default CompanyLogo;
