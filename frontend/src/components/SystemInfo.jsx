
import styles from "./SystemInfo.module.css";

function SystemInfo({ isMonitoring }) {

  const systemDetails = [
    {
      label: "Camera ID",
      value: "CAM-001",
    },
    {
      label: "Location",
      value: "IT Building",
    },
    {
      label: "Detection Mode",
      value: "Head Counting",
    },
    {
      label: "Recognition",
      value: "Disabled",
    },
  ];

  return (
    <div className={styles.panel}>

      <div className={styles.panelHeading}>
        <div>
          <h3>System Information</h3>
          <p>Monitoring configuration</p>
        </div>
      </div>

      {systemDetails.map((item, index) => (

        <div className={styles.systemRow} key={index}>

          <span>{item.label}</span>

          <strong>{item.value}</strong>

        </div>

      ))}

      <div className={styles.systemRow}>

        <span>Monitoring</span>

        <strong className={isMonitoring ? styles.onlineText : styles.pausedText}>
          {isMonitoring ? "Active" : "Paused"}
        </strong>

      </div>

    </div>
  );
}

export default SystemInfo;
