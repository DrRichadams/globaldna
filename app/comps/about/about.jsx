"use client";

import styles from "./about.module.css";
import { motion } from "framer-motion";

const containerVariants = {
  hidden: {},
  show: {
    transition: {
      staggerChildren: 0.2,
    },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 60, scale: 0.95 },
  show: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: 0.5 },
  },
};

export default function About() {
  return (
    <div className={styles.about_container}>
      {/* TITLE */}
      <motion.h3
        className={styles.about_main_title}
        initial={{ opacity: 0, y: 60 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
      >
        About Us
      </motion.h3>

      {/* STATS */}
      <motion.div
        className={styles.about_stats_container}
        variants={containerVariants}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true }}
      >
        <motion.div
          variants={cardVariants}
          className={`${styles.common_abouts} ${styles.about_reach}`}
        >
          <img src="/images/about/black-earth.png" alt="icon" />
          <div>
            <h4>
              Our reach
              <br /> is world wide
            </h4>
            <p>We are in most African countries and beyond</p>
          </div>
        </motion.div>

        <motion.div
          variants={cardVariants}
          className={`${styles.common_abouts} ${styles.about_clients_number}`}
        >
          <img
            src="/images/about/dna-tree.png"
            alt="icon"
            className={styles.individual_clients_num_img}
          />

          <div className={styles.happy_main_container}>
            <div className={styles.happy_clients_box}>
              <div className={styles.people_circles}>
                {[1, 2, 3].map((p, i) => (
                  <motion.div
                    key={i}
                    className={styles[`people_circle${p}`]} // keeps sizing, border-radius, overflow
                    initial={{ scale: 0, opacity: 0 }}
                    whileInView={{ scale: 1, opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{
                      duration: 0.4,
                      delay: i * 0.15,
                      ease: "easeOut",
                    }}
                  >
                    <img
                      src={`/images/about/man${p}.jpg`}
                      alt={`person ${p}`}
                    />
                  </motion.div>
                ))}
              </div>

              <motion.p
                className={styles.happy_title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: 0.5 }}
              >
                10k+ Clients
              </motion.p>
            </div>

            <div className={styles.happy_details}>
              <h4>Our Influency stretches much further</h4>
              <p>We have helped tens of thousands of clients gain closure</p>
            </div>
          </div>
        </motion.div>

        <motion.div
          variants={cardVariants}
          className={`${styles.common_abouts} ${styles.about_privacy}`}
        >
          <img src="/images/about/dna-privacy.png" alt="icon" />
          <div>
            <h4>Privacy and Confidentiality</h4>
            <p>We are very strict with the privacy of our clients</p>
          </div>
        </motion.div>
      </motion.div>

      {/* SECOND SECTION */}
      <motion.div
        className={styles.about_second_section}
        initial={{ opacity: 0, y: 80 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.7 }}
      >
        <div className={styles.cant_fake_genetics}>
          <div className={styles.accuracy_tag}>
            <p>99.99%</p>
            <img src="/images/about/dna-logo.png" alt="icon" />
            <p>Accuracy</p>
          </div>

          <h3 className={styles.about_accuracy_title}>
            Modern <span>Genetics</span>
            <br />
            cannot be faked
          </h3>

          <p className={styles.about_accuracy_subtitle}>
            You can't fake genetics, trust us for all you DNA testing
          </p>

          <motion.div
            className={styles.about_machine}
            whileHover={{ scale: 1.05 }}
          >
            <div className={styles.machine_img_box}>
              <img src="/images/about/dna-machine.png" alt="icon" />
            </div>

            <p>
              We use state of the art machinery that produces accurate results
            </p>
          </motion.div>
        </div>

        <div className={styles.consultancy_social_media}>
          <motion.div
            className={styles.book_consultancy}
            whileHover={{ y: -8 }}
          >
            <img src="/images/about/pink-dna.png" alt="icon" />

            <h4>The home of DNA testing</h4>

            <p>Get in touch with us today to book your quick consultation</p>

            <button>Book a consultation</button>
          </motion.div>

          <motion.div
            className={styles.about_social_media_box}
            whileHover={{ y: -8 }}
          >
            <div className={styles.social_media_details_box}>
              <h5>Join our vibrant community</h5>

              <p>Get instant answers to your burning question</p>

              <div className={styles.social_media_icon_box}>
                <img src="/images/about/fb-3d.png" alt="icon" />
              </div>
            </div>

            <button className={styles.about_social_media_btn}>
              <p>Follow us on Facebook</p>
              <img src="/images/about/top-right-arrow.png" alt="icon" />
            </button>
          </motion.div>
        </div>
      </motion.div>
    </div>
  );
}
