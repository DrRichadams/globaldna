import styles from "./contact.module.css";

export default async function Contact() {
  return (
    <div className={styles.contact_container}>
      <h3 className={styles.contact_title}>Get in touch with us</h3>
      <form className={styles.contact_form}>
        <div className={styles.contact_fields1}>
          <input type="text" placeholder="Name" />
          <input type="text" placeholder="Phone" />
        </div>
        <input
          type="email"
          placeholder="Email Address"
          className={styles.email_input}
        />
        <textarea
          name=""
          placeholder="Message"
          className={styles.contact_message}
        />
        <button className={styles.submit_btn}>Submit</button>
      </form>
      <div className={styles.contact_important_information}>
        <h4>Operating hours</h4>
        <div className={styles.days_box}>
          <p className={styles.days_span_title}>Mondays to Fridays</p>
          <p className={styles.days_span}>08:00Hrs - 17:00Hrs</p>
        </div>
        <div className={styles.days_box}>
          <p className={styles.days_span_title}>Saturdays</p>
          <p className={styles.days_span}>08:00Hrs - 15:00Hrs</p>
        </div>
        <div className={styles.days_box}>
          <p className={styles.days_span_title}>Sundays</p>
          <p className={styles.days_span}>Closed</p>
        </div>
      </div>
    </div>
  );
}
