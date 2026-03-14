"use client";

import styles from "./faq.module.css";
import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";

export default function Faq() {
  const [openIndex, setOpenIndex] = useState(null);

  return (
    <div className={styles.faq_container}>
      <motion.h3
        className={styles.faq_title}
        initial={{ opacity: 0, y: 80, scale: 0.9 }}
        whileInView={{ opacity: 1, y: 0, scale: 1 }}
        viewport={{ amount: 0.3 }}
        transition={{ duration: 0.6, delay: 0.15 }}
      >
        Frequently Asked Questions
      </motion.h3>

      <div className={styles.faqs_box}>
        {new Array(12).fill(0).map((_, i) => {
          const isOpen = openIndex === i;

          return (
            <motion.div
              key={i}
              className={styles.que_ans_box}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ amount: 0.2 }}
              transition={{ duration: 0.4, delay: i * 0.06 }}
            >
              <div
                className={styles.question_box}
                onClick={() => setOpenIndex(isOpen ? null : i)}
              >
                <p>Where is your branch located</p>

                <motion.button
                  className={styles.plus_btn}
                  animate={{ rotate: isOpen ? 45 : 0 }}
                  transition={{ duration: 0.25 }}
                >
                  +
                </motion.button>
              </div>

              <AnimatePresence>
                {isOpen && (
                  <motion.div
                    className={styles.answer_box}
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.35 }}
                  >
                    <p>
                      We have many branches all around Zimbabwe and outside
                      Zimbabwe, get in contact with us, let us know your
                      location and we will give you a specific branch.
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}
