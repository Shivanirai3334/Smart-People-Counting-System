
import StatCard from "./StatCard";
import styles from "./StatsGrid.module.css";

function StatsGrid({ entries, exits, occupancy }) {

  const stats = [
    {
      title: "Total Entries",
      value: entries,
      description: {
        text: "People entered today",
        type: "positive",
      },
      icon: "↗",
      color: "green",
    },
    {
      title: "Total Exits",
      value: exits,
      description: {
        text: "People exited today",
        type: "negative",
      },
      icon: "↙",
      color: "red",
    },
    {
      title: "Current Occupancy",
      value: occupancy,
      description: {
        text: "People currently inside",
        type: "",
      },
      icon: "♟",
      color: "blue",
      highlight: true,
    },
    {
      title: "Total Movement",
      value: entries + exits,
      description: {
        text: "Combined entry and exit count",
        type: "",
      },
      icon: "⇄",
      color: "purple",
    },
  ];

  return (
    <section className={styles.statsGrid}>

      {stats.map((stat, index) => (
        <StatCard
          key={index}
          {...stat}
        />
      ))}

    </section>
  );
}

export default StatsGrid;
