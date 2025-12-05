import styles from "./page.module.css";
import { MatchTimeline } from "@/components/MatchTimeline";
import { sampleEvents } from "@/data/sampleEvents";

export default function Home() {
  return (
    <main className={styles.page}>
      <div className={styles.shell}>
        <MatchTimeline events={sampleEvents} />
      </div>
    </main>
  );
}
