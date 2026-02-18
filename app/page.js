import Image from "next/image";
import styles from "./page.module.css";
import Banner from "./comps/banner/banner";
import About from "./comps/about/about";

export default function Home() {
  return (
    <div className={styles.container}>
      <Banner />
      <About />
      <div style={{ height: "100vh" }}></div>
    </div>
  );
}
