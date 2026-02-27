"use client";
import Link from "next/link";
import styles from "./foundation.module.css";

export default function Foundation() {
  return (
    <section className={styles.foundation_section}>
      {/* Parallax Video */}
      <div className={styles.video_container}>
        <video autoPlay muted loop playsInline className={styles.video}>
          <source src="/videos/foundation-bg.mp4" type="video/mp4" />
        </video>
      </div>

      {/* Dark Overlay */}
      <div className={styles.overlay}></div>

      {/* Content */}
      <div className={styles.foundation_container}>
        <h3>Our Philanthropic Work</h3>
        <p>
          Through the Tinashe Mugabe Foundation, we extend support to vulnerable
          women and children, particularly those impacted by paternity-related
          challenges, offering assistance, education, and access to trusted
          genetic testing.
        </p>

        <Link href="#">
          <button>Visit Our Website</button>
        </Link>
      </div>
    </section>
  );
}
