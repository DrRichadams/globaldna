import styles from "./about.module.css";

export default function About() {
  return (
    <div className={styles.about_container}>
      <h3 className={styles.about_main_title}>About Us</h3>
      <div className={styles.about_stats_container}>
        <div className={`${styles.common_abouts} ${styles.about_reach}`}>
          <img src="/images/about/black-earth.png" alt="icon" />
          <div>
            <h4>
              Our reach
              <br /> is world wide
            </h4>
            <p>We are in most African countries and beyond</p>
          </div>
        </div>
        <div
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
                <div className={styles.people_circle1}>
                  <img src="/images/about/man1.jpg" alt="man" />
                </div>
                <div className={styles.people_circle2}>
                  <img src="/images/about/man2.jpg" alt="man" />
                </div>
                <div className={styles.people_circle3}>
                  <img src="/images/about/man3.jpg" alt="man" />
                </div>
              </div>
              <p className={styles.happy_title}>10k+ Clients</p>
            </div>
            <div className={styles.happy_details}>
              <h4>Our Influency stretches much further</h4>
              <p>We have helped tens of thousands of clients gain closure</p>
            </div>
          </div>
        </div>
        <div className={`${styles.common_abouts} ${styles.about_privacy}`}>
          <img src="/images/about/dna-privacy.png" alt="icon" />
          <div>
            <h4>Privacy and Confidentiality</h4>
            <p>We are very strict with the privacy of our clients</p>
          </div>
        </div>
      </div>
      <div className={styles.about_second_section}>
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
          <div className={styles.about_machine}>
            <div className={styles.machine_img_box}>
              <img src="/images/about/dna-machine.png" alt="icon" />
            </div>
            <p>
              We use state of the art machinery that produces accurate results
            </p>
          </div>
        </div>
        <div className={styles.consultancy_social_media}>
          <div className={styles.book_consultancy}>
            <img src="/images/about/pink-dna.png" alt="icon" />
            <h4>The home of DNA testing</h4>
            <p>Get in touch with us today to book your quick consultation</p>
            <button>Book a consultation</button>
          </div>
          <div className={styles.about_social_media_box}>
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
          </div>
        </div>
      </div>
    </div>
  );
}
