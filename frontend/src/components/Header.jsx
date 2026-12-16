import styles from "./Header.module.css";

function Header() {
  return (
    <header className={styles.header}>

      <div>
        <h1>Dashboard Overview</h1>

        <p>
          Monitor people movement inside your building.
        </p>
      </div>

      <div className={styles.headerRight}>

        <div className={styles.date}>
          {new Date().toLocaleDateString("en-IN", {
            day: "2-digit",
            month: "short",
            year: "numeric",
          })}
        </div>

        <div className={styles.profile}>
          AD
        </div>

      </div>

    </header>
  );
}

export default Header;