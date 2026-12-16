
import styles from "./MonitoringBanner.module.css";

function MonitoringBanner({ isMonitoring, onToggle }) {
  return (
    <section className={styles.monitorBanner}>

      <div className={styles.monitorInfo}>

        <div
          className={`${styles.liveIndicator} ${
            !isMonitoring ? styles.pausedIndicator : ""
          }`}
        ></div>

        <div>
          <h3>
            {isMonitoring
              ? "Monitoring Active"
              : "Monitoring Paused"}
          </h3>

          <p>
            Camera 01 · IT Building Main Gate
          </p>
        </div>

      </div>

      <button
        className={
          isMonitoring ? styles.pauseBtn : styles.startBtn
        }
        onClick={onToggle}
      >
        {isMonitoring
          ? "Ⅱ Pause Monitoring"
          : "▶ Start Monitoring"}
      </button>

    </section>
  );
}

export default MonitoringBanner;
