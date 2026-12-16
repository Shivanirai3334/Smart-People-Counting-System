
import styles from "./RecentActivity.module.css";

function RecentActivity({ activities }) {
  return (
    <div className={styles.panel}>

      <div className={styles.panelHeading}>

        <div>
          <h3>Recent Activity</h3>
          <p>Latest detected movements</p>
        </div>

        <button className={styles.viewBtn}>
          View All
        </button>

      </div>

      <div className={styles.activityList}>

        {activities.map((activity) => (

          <div
            className={styles.activityItem}
            key={activity.id}
          >

            <div
              className={`${styles.activityIcon} ${
                activity.type === "Entry"
                  ? styles.entry
                  : styles.exit
              }`}
            >
              {activity.type === "Entry" ? "↗" : "↙"}
            </div>

            <div className={styles.activityDetails}>

              <h4>Person {activity.type}</h4>

              <p>{activity.time}</p>

            </div>

            <span
              className={
                activity.type === "Entry"
                  ? styles.entryLabel
                  : styles.exitLabel
              }
            >
              {activity.type}
            </span>

          </div>

        ))}

      </div>

    </div>
  );
}

export default RecentActivity;
