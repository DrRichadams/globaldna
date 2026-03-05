import styles from "./testimonials.module.css";
import { testimonials as tests } from "../../../data/testimonials.json";

export default function Testimonials() {
  return (
    <div className={styles.testimonial_container}>
      <h3 className={styles.testimonial_main_title}>
        Our Happy <span>Clients</span>
      </h3>
      <p className={styles.testimonial_subtitle}>
        Real stories from individuals and families who trusted us with life’s
        most important questions and received accurate, confidential, and
        life-changing answers.
      </p>
      <div className={styles.testimonials_listing}>
        {tests.map((test, i) => (
          <div className={styles.testimonial_box} key={i}>
            <div className={styles.client_box}>
              <div className={styles.client_img_box}>
                <img src={test.img} alt="profile" />
              </div>
              <div className={styles.client_details}>
                <p>{test.name}</p>
                <div>
                  {/* <img
                    src="/images/testimonials/star2.png"
                    alt="star"
                    className={styles.star_img}
                  /> */}
                  {Array(test.rating)
                    .fill(0)
                    .map((_, i) => (
                      <img
                        src="/images/testimonials/star2.png"
                        alt="star"
                        key={i}
                        className={styles.star_img}
                      />
                    ))}
                  {Array(5 - test.rating)
                    .fill(0)
                    .map((_, i) => (
                      <img
                        src="/images/testimonials/star2-outline.png"
                        alt="star"
                        key={i}
                        className={styles.star_img}
                      />
                    ))}
                </div>
              </div>
            </div>
            <div className={styles.client_testimonial}>
              <p className={styles.testimonial_text}>{test.testimonial}</p>
              <p>{test.location}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
