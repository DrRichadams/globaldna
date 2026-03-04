import styles from "./news.module.css";

export default function Newsletter() {
  return (
    <div className={styles.news_container}>
      <img
        src="/images/newsletter/world-ethernet.png"
        alt="img"
        className={styles.news_img}
      />
      <div className={styles.news_details_box}>
        <h4>Newsletter</h4>
        <p>
          Join our monthly newsletter where we give you promotions and latest
          news.
        </p>
        <form className={styles.news_form}>
          <input type="text" placeholder="Email Address" />
          <button>Submit</button>
        </form>
      </div>
    </div>
  );
}
