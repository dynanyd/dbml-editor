import Header from "@/components/header";
import Canvas from "@/components/canvas";
import styles from "./page.module.scss";

export default function Home() {
  return (
    <div className={styles.page}>
      <Header text={"DBML Editor"} />
      <main className={styles.workspace}>
        <Canvas />
      </main>
    </div>
  );
}
