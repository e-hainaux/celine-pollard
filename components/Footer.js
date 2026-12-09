import Link from "next/link";

import styles from "./footer.module.css";

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <p className={styles.text}>
        &copy; {new Date().getFullYear()}{" "}
        <a
          className={styles.link}
          href="https://www.ehweb.fr"
          target="_blank"
          rel="noopener noreferrer"
        >
          EH WEB
        </a>{" "}
        - Tous droits réservés.
      </p>
      <p className={styles.text}>
        <Link className={styles.link} href="/legal">
          Mentions légales
        </Link>
      </p>
    </footer>
  );
}
