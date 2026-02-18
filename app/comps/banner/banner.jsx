import styles from "./banner.module.css";
import Link from "next/link";

export default function Banner() {
  return (
    <div className={styles.banner_container}>
      <nav className={styles.navbar}>
        <img
          src="/images/banner/global-dna-logo.png"
          alt="logo"
          className={styles.logo}
        />
        <ul className={styles.nav_links}>
          <li>
            <Link href={"#"}>Home</Link>
          </li>
          <li>
            <Link href={"#"}>Services</Link>
          </li>
          <li>
            <Link href={"#"}>About us</Link>
          </li>
          <li>
            <Link href={"#"}>Contact</Link>
          </li>
        </ul>
        <button className={styles.nav_cta}>
          <img src="/images/banner/appointment.png" alt="icon" />
          <p>Book appointment</p>
        </button>
      </nav>
      <img
        src="/images/banner/banner-img.jpg"
        alt="banner image"
        className={styles.banner_img}
      />
      <div className={styles.banner_infor}>
        <h3 className={styles.banner_title}>
          For your peace of mind <br />
          Global DNA Zimbabwe is here for you.
        </h3>
        <p className={styles.banner_subtitle}>
          Providing accurate, confidential, and legally recognized DNA testing
          services across Zimbabwe, with fast turnaround times and compassionate
          support every step of the way.
        </p>
        <Link href={"#"}>
          <button className={styles.cta_btn}>
            <p>Get in touch</p>
            <div className={styles.btn_img_box}>
              <img src="/images/banner/arrow1.png" alt="icon" />
            </div>
          </button>
        </Link>
        <img
          src="/images/banner/prop.png"
          alt="prop"
          className={styles.img_prop}
        />
      </div>
    </div>
  );
}
