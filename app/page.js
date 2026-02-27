import Image from "next/image";
import styles from "./page.module.css";
import Banner from "./comps/banner/banner";
import About from "./comps/about/about";
import Services from "./comps/services/services";
import Faq from "./comps/faq/faq";
import Testimonials from "./comps/testimonials/testimonials";
import Foundation from "./comps/tmfoundation/foundation";

export default function Home() {
  return (
    <div className={styles.container}>
      <Banner />
      <About />
      <Services />
      <Faq />
      <Testimonials />
      <Foundation />
      <div style={{ height: "100vh" }}></div>
    </div>
  );
}
