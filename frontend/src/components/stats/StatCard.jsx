
import styles from "./StatCard.module.css";

function StatCard({ title, value, description, icon, color, highlight }) {
  return (
    <div
      className={`${styles.statCard} ${
        highlight ? styles.highlightCard : ""
      }`}
    >

      <div className={styles.statTop}>

        <span>{title}</span>

        <div className={`${styles.statIcon} ${styles[color]}`}>
          {icon}
        </div>

      </div>

      <h2>{value}</h2>

      <p className={styles[description.type] || ""}>
        {description.text}
      </p>

    </div>
  );
}

export default StatCard;
