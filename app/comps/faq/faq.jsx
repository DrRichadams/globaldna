import styles from "./faq.module.css";

export default function Faq() {
  return (
    <div className={styles.faq_container}>
      <h3 className={styles.faq_title}>Frequently Asked Questions</h3>
      <div className={styles.faqs_box}>
        {new Array(12).fill(0).map((_, i) => (
          <div className={styles.que_ans_box} key={i}>
            <div className={styles.question_box}>
              <p>Where is your branch located</p>
              <button className={styles.plus_btn}>+</button>
            </div>
            <div className={styles.answer_box}>
              <p>
                We have many branches all around Zimbabwe and outside Zimbabwe,
                get in contact with us, let us know your location and we will
                give you a specific branch
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
