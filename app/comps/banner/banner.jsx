"use client";

import { useState } from "react";
import styles from "./banner.module.css";
import Link from "next/link";

export default function Banner() {
  const [isMobile, setIsMobile] = useState(false);
  const toggleMobile = () => {
    setIsMobile(!isMobile);
  };
  return (
    <div className={styles.banner_container}>
      <div
        className={`${isMobile ? `${styles.mobile_nav_container_common} ${styles.mobile_nav_container_active}` : `${styles.mobile_nav_container_common} ${styles.mobile_nav_container_inactive}`}`}
      >
        <button
          onClick={() => toggleMobile()}
          className={styles.close_mobile_nav_btn}
        >
          <img src="/images/nav/close.png" alt="Close" />
        </button>
        <ul className={styles.mobile_nav_links}>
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
        <button className={styles.mobile_nav_cta}>
          <div className={styles.mobile_nav_img_box}>
            <img src="/images/banner/appointment.png" alt="icon" />
          </div>
          <p>Book appointment</p>
        </button>
        <ul className={styles.mobile_nav_social_links}>
          <li>
            <Link
              href="https://www.facebook.com/GlobalDNAGlobally"
              target="_blank"
            >
              <img src="/images/socials/facebook.png" alt="" />
            </Link>
          </li>
          <li>
            <Link
              href="https://www.instagram.com/global_dna_zimbabwe/"
              target="_blank"
            >
              <img src="/images/socials/instagram.png" alt="" />
            </Link>
          </li>
          <li>
            <Link
              href="https://www.youtube.com/@theclosurednashow"
              target="_blank"
            >
              <img src="/images/socials/youtube.png" alt="" />
            </Link>
          </li>
        </ul>
      </div>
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
        <button className={styles.nav_menu_btn} onClick={() => toggleMobile()}>
          <img src="/images/nav/menu.png" alt="Menu" />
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
        {/* <img
          src="/images/banner/prop.png"
          alt="prop"
          className={styles.img_prop}
        /> */}
      </div>
    </div>
  );
}
