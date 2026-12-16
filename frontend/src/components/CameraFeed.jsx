
import styles from "./CameraFeed.module.css";

function CameraFeed() {
  return (
    <div className={styles.panel}>

      <div className={styles.panelHeading}>

        <div>
          <h3>Live Camera Feed</h3>
          <p>IT Building Main Gate</p>
        </div>

        <span className={styles.cameraStatus}>
          ● LIVE
        </span>

      </div>

      <div className={styles.cameraScreen}>

        <div className={styles.cameraPlaceholder}>

          <div className={styles.cameraSymbol}>
            📹
          </div>

          <h3>Camera Feed</h3>

          <p>Waiting for camera connection</p>

          <span>CAMERA 01</span>

        </div>

        <div className={styles.cameraOverlay}>
          <span>CAM 01</span>
          <span>ANONYMOUS COUNTING</span>
        </div>

      </div>

      <div className={styles.cameraFooter}>

        <div>
          <span className={styles.smallDot}></span>
          Camera Status: Connected
        </div>

        <div>
          Counting Mode: Anonymous
        </div>

      </div>

    </div>
  );
}

export default CameraFeed;
