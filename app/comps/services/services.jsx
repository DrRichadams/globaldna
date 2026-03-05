import styles from "./services.module.css";
import { services } from "../../../data/services.json";

export default function Services() {
  return (
    <div className={styles.services_container}>
      <h3 className={styles.services_main_title}>Our full scope of services</h3>
      <div className={styles.services_listing}>
        {services.map((service, i) => (
          <div key={i} className={styles.service_container}>
            <div className={styles.service_accent1}></div>
            <div className={styles.service_inner_container}>
              <p className={styles.service_icon}>{service.icon}</p>
              <h3 className={styles.service_title}>{service.title}</h3>
              <p className={styles.service_description}>
                {service.description}
              </p>
              <div className={styles.sub_services_listing}>
                {service.subServices.map((subservice, i) => (
                  <div className={styles.subservice_box} key={i}>
                    <img src="/images/services/tic.png" alt="tick" />
                    <p>{subservice.title}</p>
                  </div>
                ))}
              </div>
              <button className={styles.service_cta}>
                <img src="/images/about/top-right-arrow.png" alt="arrow" />
              </button>
            </div>
            <div className={styles.service_accent2}></div>
          </div>
        ))}
      </div>
    </div>
  );
}
