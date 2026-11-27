import { Link } from "@/i18n/navigation";
import Image from "next/image";
import styles from "./logo.module.css";

const CompanyLogo = () => {
  return (
    <Link className={styles.logoLink} href="/">
      <Image
        src="/images/web-logo.png"
        alt="logo"
        width={190}
        height={50}
        loading="eager"
        priority
        quality={100}
        unoptimized
        className={styles.logoImage}
        style={{ width: "100%", height: "auto", maxHeight: "42px" }}
      />
    </Link>
  );
};

export default CompanyLogo;
