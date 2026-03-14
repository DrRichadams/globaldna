"use client";

import { useState } from "react";
import styles from "./banner.module.css";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";

export default function Banner() {
  const [isMobile, setIsMobile] = useState(false);

  const toggleMobile = () => {
    setIsMobile(!isMobile);
  };

  return (
    <div className={styles.banner_container}>
      {/* MOBILE NAV */}
      <AnimatePresence>
        {isMobile && (
          <motion.div
            className={styles.mobile_nav_container}
            initial={{ x: "-100%" }}
            animate={{ x: 0 }}
            exit={{ x: "-100%" }}
            transition={{ duration: 0.4 }}
          >
            <button
              onClick={toggleMobile}
              className={styles.close_mobile_nav_btn}
            >
              <img src="/images/nav/close.png" alt="Close" />
            </button>

            <ul className={styles.mobile_nav_links}>
              <li>
                <Link href="#">Home</Link>
              </li>
              <li>
                <Link href="#">Services</Link>
              </li>
              <li>
                <Link href="#">About us</Link>
              </li>
              <li>
                <Link href="#">Contact</Link>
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
          </motion.div>
        )}
      </AnimatePresence>

      {/* NAVBAR */}
      <motion.nav
        className={styles.navbar}
        initial={{ opacity: 0, y: -40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        <img
          src="/images/banner/global-dna-logo.png"
          alt="logo"
          className={styles.logo}
        />

        <ul className={styles.nav_links}>
          <li>
            <Link href="#">Home</Link>
          </li>
          <li>
            <Link href="#">Services</Link>
          </li>
          <li>
            <Link href="#">About us</Link>
          </li>
          <li>
            <Link href="#">Contact</Link>
          </li>
        </ul>

        <button className={styles.nav_cta}>
          <img src="/images/banner/appointment.png" alt="icon" />
          <p>Book appointment</p>
        </button>

        <button className={styles.nav_menu_btn} onClick={toggleMobile}>
          <img src="/images/nav/menu.png" alt="Menu" />
        </button>
      </motion.nav>

      {/* HERO IMAGE */}
      <motion.img
        src="/images/banner/banner-img.jpg"
        alt="banner image"
        className={styles.banner_img}
        initial={{ scale: 1.15 }}
        animate={{ scale: 1 }}
        transition={{ duration: 1.5 }}
      />

      {/* HERO CONTENT */}
      <motion.div
        className={styles.banner_infor}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8 }}
      >
        <motion.h3
          className={styles.banner_title}
          initial={{ opacity: 0, y: 60 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.3 }}
        >
          For your peace of mind <br />
          Global DNA Zimbabwe is here for you.
        </motion.h3>

        <motion.p
          className={styles.banner_subtitle}
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.6 }}
        >
          Providing accurate, confidential, and legally recognized DNA testing
          services across Zimbabwe, with fast turnaround times and compassionate
          support every step of the way.
        </motion.p>

        <Link href="#">
          <motion.button
            className={styles.cta_btn}
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: 0.9 }}
          >
            <p>Get in touch</p>
            <div className={styles.btn_img_box}>
              <img src="/images/banner/arrow1.png" alt="icon" />
            </div>
          </motion.button>
        </Link>
      </motion.div>
    </div>
  );
}
