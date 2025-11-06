import React from "react";
import styles from "./Header.module.css";

export default function Header() {
  return (
    <header className={styles.header}>
      <div className="container" style={{display:"flex",alignItems:"center",justifyContent:"space-between"}}>
        <div className={styles.brand}>
          <a href="/" aria-label="News Home">
            <span className={styles.logo}>NEWS</span>
            <span className={styles.tag}>Entertainment</span>
          </a>
        </div>
        <nav className={styles.nav} aria-label="Main Navigation">
          <a href="/news">News</a>
          <a href="/india">India</a>
          <a href="/entertainment" className={styles.active}>Entertainment</a>
          <a href="/sports">Sports</a>
        </nav>
      </div>
    </header>
  );
}
