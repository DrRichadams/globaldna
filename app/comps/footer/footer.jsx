import Link from "next/link";
import styles from "./footer.module.css";

export default function Footer() {
  return (
    <div className={styles.footer_container}>
      <div className={styles.top_footer}>
        <div className={styles.footer_left}>
          <img
            src="/images/banner/global-dna-logo.png"
            alt="logo"
            className={styles.footer_logo}
          />
          <p>
            Your most trusted parter in all DNA testing. We offer these services
            without any fear, favor or bias. Get in touch with us today.
          </p>
          <ul className={styles.social_links}>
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
            {/* <li>
              <Link href="">
                <img src="/images/socials/x.png" alt="" />
              </Link>
            </li> */}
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
        <div className={styles.footer_right}>
          <div className={styles.sect}>
            <h4>Other links</h4>
            <a href="#">Services</a>
            <a href="#">About us</a>
            <a href="#">Contact us</a>
            <a href="#">Book appointment</a>
          </div>
          {/* <div className={styles.sect}>
            <h4>Other websites</h4>
            <a href="#">Tinashe Mugabe Foundation</a>
            <a href="#">Closure Corporate Wear</a>
            <a href="#">Closure Productions</a>
          </div> */}
          <div className={styles.sect}>
            <h4>WhatsApp Links</h4>
            <a href="#">Helpdesk</a>
            <a href="#">Marketing Department</a>
            <a href="#">Accounts Department</a>
            <a href="#">Results Enquiry</a>
          </div>
          <div className={styles.sect}>
            <h4>Contact Details</h4>
            <p>
              <span>Email:</span> <br />
              info@globaldnaint.com
            </p>
            <p>
              <span>Phone:</span> <br />
              +263 77 574 0040
            </p>
            <p>
              <span>Address:</span> <br />
              201 Samora Machel Avenue, Eastlea
            </p>
          </div>
        </div>
      </div>
      <div className={styles.bottom_footer}>
        <p>Global DNA 2026. All rights reserved</p>
        <p>The official websiter for Global DNA Zimbabwe</p>
      </div>
    </div>
  );
}
